# 16周滚动现金流预测模型（16-Week Rolling Cash Flow Forecast）Excel 实施方案

---

## 1. 方案总览与架构设计原则

### 1.1 实施目标
本实施方案旨在将宠物产品企业的财务核算数据（**QuickBooks Online / QBO**）与业务订单数据（**SOS Inventory**）在 Excel 中构建为一套轻量化、可每周滚动维护的 **经营现金流预测与资金风险分析工具（Operational Cash Flow Planning Model）**，解决三大核心问题：
1. **分阶段收款预测**：将未开票销售订单（SO）拆分为“定金（Deposit）”与“发货前尾款（Final Payment）”两个独立现金流事件。
2. **采购承诺转化**：将尚未收货、未入账的采购订单（PO）按供应商条款拆分为“预付款”与“收货/账期尾款”，映射至未来16周。
3. **跨系统防重算（Deduplication）**：建立 QBO（A/R、A/P）与 SOS（SO、PO）的订单级关联规则，确保每一笔现金流仅被计算一次。

### 1.2 核心建模规范与工程原则
- **零宏/零 VBA（Zero-VBA）**：全部采用现代 Excel 函数（`XLOOKUP`、`SUMIFS`、`IFS`、`MAX`、`IFERROR` 等）与结构化超级表（Excel Tables，`Ctrl+T`），确保透明、易审计，且保留未来平滑迁移至 Google Sheets 的兼容性。
- **原始区与计算区物理隔离**：所有导入工作表严格划分为 **左侧原始粘贴区（浅灰表头，仅允许“粘贴为数值”）** 与 **右侧模型计算区（浅黄表头，公式自动向下填充并建议锁定保护）**。
- **财务建模色彩规范**：
  - **蓝色字体**：手工录入参数、银行余额或人工覆盖日期（Override）。
  - **黑色字体**：本表内部计算公式。
  - **绿色字体**：跨工作表引用公式。
  - **浅红底色**：条件格式触发的异常警告、资金缺口或核对不平项。
- **全量金额守恒（No Dollar Left Behind）**：除未来16周（`W1` 至 `W16`）外，强制设置 **`W0（历史逾期/待处理）`** 与 **`W17+（16周以外远期）`** 两个兜底分桶，确保导出总金额与预测归集总金额 100% 勾稽。

---

## 2. 工作表架构蓝图（8个核心工作表）

严格遵循8表极简架构，并将顾问提示的“固定经营支出（工资、租金、税费等）”轻量化内置于规则配置表中：

| 序号 | 工作表名称（Tab Name） | 核心定位 | 更新频率 | 数据流向 |
| :--- | :--- | :--- | :--- | :--- |
| 01 | `01_Dashboard` | **管理层资金风险看板**：KPI卡片、16周现金趋势图、安全线预警、大额收支与数据健康度 | 自动刷新 | 汇总 `02`、`08` |
| 02 | `02_Weekly_CF_Engine` | **16周滚动现金流计算引擎**：周初余额、分来源/分确定性流入流出、期末余额与压力测试 | 自动刷新 | 归集 `03`–`07` |
| 03 | `03_QBO_AR` | **QBO 应收账款表**：导入未结发票，处理逾期重排与收款周次映射 | 每周导入 | 输入至 `02`、`05`、`08` |
| 04 | `04_QBO_AP` | **QBO 应付账款表**：导入未结账单，处理付款周次映射及与 PO 的匹配标记 | 每周导入 | 输入至 `02`、`06`、`08` |
| 05 | `05_SOS_Sales_Orders` | **SOS 销售订单表**：拆分定金/尾款，扣减已收款与已转 QBO A/R 金额 | 每周导入 | 引用 `03`、`07`；输出至 `02`、`08` |
| 06 | `06_SOS_Purchase_Orders` | **SOS 采购订单表**：拆分预付款/未收货承诺，扣减已付款与已收货/已转 A/P 金额 | 每周导入 | 引用 `04`、`07`；输出至 `02`、`08` |
| 07 | `07_Mapping_Rules` | **全局参数与规则中枢**：起始日锚点、现金安全线、客户/供应商付款条款、固定经营支出表 | 按需维护 | 驱动 `02`–`06` |
| 08 | `08_Reconciliation_Checks` | **稽核与异常诊断表**：金额勾稽、重复单号、缺失日期、未匹配规则与跨系统异常预警 | 自动刷新 | 监控 `03`–`07`；状态输出至 `01` |

> **第二阶段可选扩展表**：`09_Forecast_vs_Actual`（周度预测快照与实际银行流水偏差复盘表），用于量化收付款延迟天数并持续校准模型假设。

---

## 3. 逐表字段设计与核心公式规范

### 3.1 `07_Mapping_Rules`（全局参数与业务规则中枢）

包含四个结构化配置区域：

#### 区域 A：全局控制面板（Global Control Panel，命名单元格）
| 单元格命名 | 示例值 | 说明 |
| :--- | :--- | :--- |
| `Forecast_Start_Date` | `2026-12-07` | 预测第1周（`W1`）的周一日期（每周更新时向后滚动7天） |
| `Beginning_Bank_Cash` | `$125,000` | 当周实际银行可用现金总余额（手工录入，蓝色字体） |
| `Min_Cash_Threshold` | `$50,000` | 管理层设定的现金安全红线（低于此值触发看板标红预警） |
| `Default_SO_Deposit_Pct` | `50%` | 销售订单默认定金比例（当订单无特殊条款时启用） |
| `Default_Final_Pay_LeadDays` | `-3` | 发货前收尾款提前天数（例如 `-3` 表示预计发货日前3天收款） |
| `Overdue_AR_Bucket_Rule` | `W1` | 逾期应收账款默认归集周次（可选 `W0` 单独列示，或归入 `W1`/`W2`） |
| `Scenario_AR_Delay_Weeks` | `0` | 压力测试开关：A/R 及 SO 尾款整体延迟周数（基准 `0`，保守 `1` 或 `2`） |

#### 区域 B：供应商付款条款主数据表（Excel Table: `tbl_Vendor_Terms`）
用于解决“不能直接将预计收货日等同于付款日”的核心痛点：
- 字段：`Supplier_Name`（供应商名称）| `Prepay_Pct`（预付款比例，如 20%）| `Prepay_Timing_Days`（下单后几天付预付，如 0）| `Balance_Trigger`（尾款触发点：`On_Receipt` 收货后 / `Before_Ship` 发货前）| `Net_Terms_Days`（账期天数，如 30 / 60 / -7）| `Notes`（备注）

#### 区域 C：客户默认收款规则表（Excel Table: `tbl_Customer_Terms`）
用于区分 Ecommerce（全额预付）、Wholesale（50/50 或 Net 30）、Private Label（定金+尾款）：
- 字段：`Channel_or_Customer` | `Deposit_Pct` | `Final_Pct` | `Final_Pay_Offset_Days`（相对预计发货日偏移天数）

#### 区域 D：固定经营现金支出表（Excel Table: `tbl_Other_OpEx`）
*补足 QBO A/P 之外的刚性现金流出（如工资、房租、税费、贷款还款、软件订阅等）：*
- 字段：`Item_Name`（项目名称）| `Category`（Payroll / Rent / Tax / Debt / Other）| `Confidence`（默认 `Confirmed`）| `Frequency`（Bi-Weekly / Monthly / One-Off）| `Amount`（单次金额）| `First_Pay_Date`（基准付款日）| `End_Date`（结束日，可选）

---

### 3.2 周次归集统一算法（Standard Week-Bucket Formula）

所有带有“预计现金流日期（`Cash_Date`）”的记录均通过以下统一逻辑归入对应周次（假设 `Cash_Date` 在列 `K2`）：

```excel
=IF(K2="", "Missing_Date",
  LET(
    wk, INT((K2 - Forecast_Start_Date) / 7) + 1,
    IFS(
      wk < 1,  "W0_Overdue",
      wk > 16, "W17_Beyond",
      TRUE,    "W" & wk
    )
  )
)
```
> **兼容提示**：若需兼容旧版 Excel 或 Google Sheets，可将 `LET` 展开为标准 `IF` 嵌套：
> `=IF(K2="","Missing_Date", IF(INT((K2-Forecast_Start_Date)/7)+1<1, "W0_Overdue", IF(INT((K2-Forecast_Start_Date)/7)+1>16, "W17_Beyond", "W"&(INT((K2-Forecast_Start_Date)/7)+1))))`

---

### 3.3 `03_QBO_AR`（QBO 应收账款导入与清洗表，Table: `tbl_QBO_AR`）

| 区域 | 列号 | 字段名 | 来源/逻辑说明 |
| :--- | :--- | :--- | :--- |
| **原始导入区** | A–G | `Invoice_No`, `Customer`, `SO_Ref_No`, `Invoice_Date`, `Due_Date`, `Total_Amount`, `Open_Balance` | 从 QBO *Open Invoices / A/R Aging Detail* 导出粘贴 |
| **人工调整区** | H | `Override_Pay_Date` | 蓝色输入：对已知延期的重点客户手填预计回款日 |
| **模型计算区** | I | `Effective_Pay_Date` | `=IF(H2<>"", H2, E2) + Scenario_AR_Delay_Weeks * 7` |
| **模型计算区** | J | `Forecast_Week` | 调用 3.2 节统一周次公式（若为 `W0_Overdue` 且参数开启自动顺延，可按规则映射至 `W1`） |
| **模型计算区** | K | `Confidence_Tier` | 固定为 `"Confirmed"`（财务已确认应收） |
| **模型计算区** | L | `Clean_SO_Key` | `=TRIM(UPPER(C2))`（标准化订单关联键，供 `05_SOS_Sales_Orders` 去重匹配） |

---

### 3.4 `04_QBO_AP`（QBO 应付账款导入与清洗表，Table: `tbl_QBO_AP`）

| 区域 | 列号 | 字段名 | 来源/逻辑说明 |
| :--- | :--- | :--- | :--- |
| **原始导入区** | A–G | `Bill_No`, `Vendor`, `PO_Ref_No`, `Bill_Date`, `Due_Date`, `Bill_Total`, `Open_Balance` | 从 QBO *Unpaid Bills Detail* 导出粘贴 |
| **人工调整区** | H | `Override_Pay_Date` | 蓝色输入：管理层决定延后或提前支付的计划付款日 |
| **模型计算区** | I | `Effective_Pay_Date` | `=IF(H2<>"", H2, E2)` |
| **模型计算区** | J | `Forecast_Week` | 调用 3.2 节统一周次公式 |
| **模型计算区** | K | `Confidence_Tier` | 固定为 `"Confirmed"`（财务已确认应付） |
| **模型计算区** | L | `Clean_PO_Key` | `=TRIM(UPPER(C2))`（标准化采购单关联键，供 `06_SOS_Purchase_Orders` 交叉核验） |

---

### 3.5 `05_SOS_Sales_Orders`（SOS 销售订单分阶段预测与去重表，Table: `tbl_SOS_SO`）

#### 核心数学模型
每一张未关闭销售订单拆分为两个独立现金流事件，并严格执行 **“QBO A/R 优先，SOS 仅补足未开票增量”** 的去重原则：

$$\text{Deposit}_{\text{total}} = \text{OrderValue} \times \text{DepositRate}$$

$$\text{RemainingDeposit} = \max\left(0,\; \text{Deposit}_{\text{total}} - \text{DepositReceived}\right)$$

$$\text{RemainingFinalPayment} = \max\left(0,\; \text{OrderValue} - \text{Deposit}_{\text{total}} - \text{FinalReceived} - \text{Matched\_AR\_Open} - \text{Billed\_Paid\_AR}\right)$$

*(简化实操版：若 SOS 导出包含字段 `Invoiced_Amount`（已开票金额）与 `Deposit_Received`（已收定金），则未进入 A/R 的剩余尾款更精准地等于：$\max(0, \text{OrderValue} - \max(\text{Invoiced\_Amount}, \text{Matched\_AR\_Open}) - \text{Total\_Received\_Uninvoiced})$。)*

#### 字段与公式明细
| 区域 | 列 | 字段名 | Excel 公式 / 说明 |
| :--- | :--- | :--- | :--- |
| **原始导入区** | A–I | `SO_No`, `Customer`, `Channel`, `SO_Status`, `Order_Date`, `Expected_Ship_Date`, `Order_Value`, `Amount_Paid_SOS`, `Amount_Invoiced_SOS` | 从 SOS Inventory 导出未结 Sales Orders |
| **人工覆盖区** | J–L | `Override_Deposit_Pct`, `Override_Dep_Date`, `Override_Ship_Date` | 蓝色输入：特殊订单定金比例或修正发货日 |
| **匹配与拆分** | M | `Clean_SO_Key` | `=TRIM(UPPER(A2))` |
| **匹配与拆分** | N | `Deposit_Pct` | `=IF(J2<>"", J2, XLOOKUP(C2, tbl_Customer_Terms[Channel_or_Customer], tbl_Customer_Terms[Deposit_Pct], Default_SO_Deposit_Pct))` |
| **匹配与拆分** | O | `Matched_QBO_AR_Open` | `=SUMIFS(tbl_QBO_AR[Open_Balance], tbl_QBO_AR[Clean_SO_Key], M2)`（识别已进入 QBO A/R 的未结金额） |
| **匹配与拆分** | P | `Status_Active_Flag` | `=IF(OR(D2="Closed", D2="Cancelled", D2="Void"), 0, 1)` |
| **事件1：定金** | Q | `Remaining_Deposit` | `=IF(P2=0, 0, MAX(0, G2*N2 - H2))`（若已收款大于定金，未收定金归零） |
| **事件1：定金** | R | `Deposit_Due_Date` | `=IF(Q2=0, "", IF(K2<>"", K2, E2 + 3))`（默认下单后3天内收定金，可按业务调整） |
| **事件1：定金** | S | `Deposit_Week` | 对 `R2` 调用 3.2 节统一周次公式 |
| **事件2：尾款** | T | `Remaining_Unbilled_Final` | `=IF(P2=0, 0, MAX(0, G2 - MAX(H2, G2*N2) - MAX(I2, O2)))` **（核心防重算公式：同时扣减已收款、待收定金、以及已开票/已入A/R金额）** |
| **事件2：尾款** | U | `Final_Pay_Due_Date` | `=IF(T2=0, "", IF(L2<>"", L2, F2) + Default_Final_Pay_LeadDays + Scenario_AR_Delay_Weeks*7)` |
| **事件2：尾款** | V | `Final_Pay_Week` | 对 `U2` 调用 3.2 节统一周次公式 |
| **置信度标签** | W | `Confidence_Tier` | `"Estimated"`（订单级预期收款） |

> **边界保护说明**：如果某张订单的尾款已经在 QBO 中开具发票（`Invoice`）并出现在 `03_QBO_AR` 中，公式 `MAX(I2, O2)` 会将该笔金额从 `Remaining_Unbilled_Final` 中完整扣除，改由 `03_QBO_AR` 作为 `Confirmed` 现金流入进行预测，彻底杜绝重复计算。

---

### 3.6 `06_SOS_Purchase_Orders`（SOS 采购订单承诺与防重算表，Table: `tbl_SOS_PO`）

#### 核心痛点规避：防范“已付 A/P 复活陷阱（Paid A/P Resurrection Trap）”
对于长达 8–12+ 周采购周期且存在**部分收货（Partial Receipt）**的 PO，绝对不能简单用 `PO总额 - QBO未付A/P` 计算未来支出。因为当部分收货对应的 QBO A/P 账单被支付后，其 `Open_Balance` 会变为 `0`，若仅扣减未付 A/P，已支付部分会错误地“复活”回未来 PO 预测中。

因此，本方案采用 **“收货状态 + 预付冲抵 + A/P 双向校验”** 的安全公式：
1. **已收货部分（`Received_Amount`）**：业务上已转为财务 A/P（无论已付或未付），其剩余未付现金流**完全交由 `04_QBO_AP` 接管**，不再在 PO 表中重复预测。
2. **未收货部分（`Unreceived_PO_Value = PO_Amount - Received_Amount`）**：仍处于采购承诺阶段，按预付款与尾款两个节点拆分。

$$\text{Prepayment}_{\text{due}} = \max\left(0,\; \text{PO\_Amount} \times \text{Prepay\_Pct} - \text{Prepayment\_Paid}\right)$$

$$\text{Unapplied\_Prepay} = \max\left(0,\; \text{Prepayment\_Paid} - \text{Received\_Amount} \times \text{Prepay\_Pct}\right)$$

$$\text{Remaining\_PO\_Balance} = \max\left(0,\; (\text{PO\_Amount} - \text{Received\_Amount}) - \text{Prepayment}_{\text{due}} - \text{Unapplied\_Prepay} - \text{Unreceived\_AP\_Overlap}\right)$$

#### 字段与公式明细
| 区域 | 列 | 字段名 | Excel 公式 / 说明 |
| :--- | :--- | :--- | :--- |
| **原始导入区** | A–I | `PO_No`, `Supplier`, `PO_Status`, `PO_Date`, `Expected_Receipt_Date`, `PO_Amount`, `Received_Amount`, `Prepayment_Paid`, `Payment_Terms_SOS` | 从 SOS Inventory 导出未结 Purchase Orders |
| **人工覆盖区** | J–L | `Override_Prepay_Pct`, `Override_Receipt_Date`, `Override_Balance_Pay_Date` | 蓝色输入：特殊 PO 预付比例、修正交期或协商付款日 |
| **条款匹配区** | M | `Clean_PO_Key` | `=TRIM(UPPER(A2))` |
| **条款匹配区** | N | `Prepay_Pct` | `=IF(J2<>"", J2, XLOOKUP(B2, tbl_Vendor_Terms[Supplier_Name], tbl_Vendor_Terms[Prepay_Pct], 0))` |
| **条款匹配区** | O | `Net_Terms_Days` | `=XLOOKUP(B2, tbl_Vendor_Terms[Supplier_Name], tbl_Vendor_Terms[Net_Terms_Days], 30)` |
| **交叉核验区** | P | `Matched_QBO_AP_Open` | `=SUMIFS(tbl_QBO_AP[Open_Balance], tbl_QBO_AP[Clean_PO_Key], M2)`（用于核验及防重算） |
| **交叉核验区** | Q | `Status_Active_Flag` | `=IF(OR(C2="Closed", C2="Cancelled", C2="Received"), 0, 1)` |
| **事件1：预付** | R | `Remaining_Prepayment` | `=IF(Q2=0, 0, MAX(0, F2*N2 - H2))` |
| **事件1：预付** | S | `Prepay_Due_Date` | `=IF(R2=0, "", D2 + XLOOKUP(B2, tbl_Vendor_Terms[Supplier_Name], tbl_Vendor_Terms[Prepay_Timing_Days], 0))` |
| **事件1：预付** | T | `Prepay_Week` | 对 `S2` 调用 3.2 节统一周次公式 |
| **事件2：尾款** | U | `Remaining_Unbilled_Balance` | `=IF(Q2=0, 0, MAX(0, (F2 - MAX(G2, P2)) * (1 - N2)))` **（当按比例冲抵预付时，未收货部分净尾款等于未收货且未入A/P金额乘以尾款比例 $1-\text{Prepay\_Pct}$）** |
| **事件2：尾款** | V | `Balance_Due_Date` | `=IF(U2=0, "", IF(L2<>"", L2, IF(K2<>"", K2, E2) + O2))`（基于预计收货日 + 供应商账期，或发货前偏移） |
| **事件2：尾款** | W | `Balance_Week` | 对 `V2` 调用 3.2 节统一周次公式 |
| **置信度标签** | X | `Confidence_Tier` | `"Estimated"`（采购承诺级预期流出） |

> **特殊场景处理**：若供应商要求在收货前先开具 Bill 进入 QBO A/P（即 `Matched_QBO_AP_Open > Received_Amount`），公式中的 `MAX(G2, P2)` 会自动识别并扣减已入账的 A/P 金额，确保不会同时在 A/P 表和 PO 表计提两次流出。

---

### 3.7 `02_Weekly_CF_Engine`（16周滚动现金流计算引擎）

采用横向时间轴（列结构：`W0_Overdue` | `W1` | `W2` | ... | `W16` | `Total_16W` | `W17_Beyond`），纵向按 **业务来源 + 确定性层级（Confirmed / Estimated）** 分层汇总。

#### 引擎行结构与核心公式
| 行类别 | 行项目 | 公式示例（以 `W1` 所在列 `E` 为例，列头 `E$4 = "W1"`） | 置信度 |
| :--- | :--- | :--- | :--- |
| **周初余额** | **Beginning Cash Balance** | `W1`: `=Beginning_Bank_Cash`；`W2`及以后：`=D25`（上周 Ending Cash） | Confirmed |
| **现金流入** | 1. QBO A/R 已开票应收收款 | `=SUMIFS(tbl_QBO_AR[Open_Balance], tbl_QBO_AR[Forecast_Week], E$4)` | Confirmed |
| **现金流入** | 2. SOS 销售订单未收定金 | `=SUMIFS(tbl_SOS_SO[Remaining_Deposit], tbl_SOS_SO[Deposit_Week], E$4)` | Estimated |
| **现金流入** | 3. SOS 销售订单未开票尾款 | `=SUMIFS(tbl_SOS_SO[Remaining_Unbilled_Final], tbl_SOS_SO[Final_Pay_Week], E$4)` | Estimated |
| **流入小计** | **Total Cash Inflows** | `=SUM(E7:E9)`（同时提供 `Confirmed Inflows` 与 `Estimated Inflows` 辅助行） | — |
| **现金流出** | 1. QBO A/P 已入账应付付款 | `=SUMIFS(tbl_QBO_AP[Open_Balance], tbl_QBO_AP[Forecast_Week], E$4)` | Confirmed |
| **现金流出** | 2. SOS 采购订单待付预付款 | `=SUMIFS(tbl_SOS_PO[Remaining_Prepayment], tbl_SOS_PO[Prepay_Week], E$4)` | Estimated |
| **现金流出** | 3. SOS 采购订单未收货尾款 | `=SUMIFS(tbl_SOS_PO[Remaining_Unbilled_Balance], tbl_SOS_PO[Balance_Week], E$4)` | Estimated |
| **现金流出** | 4. 固定经营支出（Payroll/Rent/Tax） | 基于 `tbl_Other_OpEx` 的周期触发公式（判断当周 `[Week_Start, Week_End]` 是否包含发薪日/付租日） | Confirmed |
| **流出小计** | **Total Cash Outflows** | `=SUM(E13:E16)` | — |
| **净现金流** | **Net Weekly Cash Flow** | `=E10 - E17` | — |
| **期末余额** | **Ending Cash Balance** | `=E5 + E18` | — |
| **风险监测** | **Cash Cushion vs. Threshold** | `=E19 - Min_Cash_Threshold`（负数即资金缺口） | — |
| **风险状态** | **Risk Flag** | `=IF(E19<0, "CRITICAL - NEGATIVE", IF(E19<Min_Cash_Threshold, "WARNING - BELOW MIN", "OK"))` | — |

#### 数学勾稽关系
对任意周次 $t \in \{1, 2, \dots, 16\}$：

$$\text{EndingCash}_t = \text{BeginningCash}_t + \text{Inflows}_t - \text{Outflows}_t$$

$$\text{BeginningCash}_{t+1} = \text{EndingCash}_t$$

#### 可选增强：单周明细下钻区（Event-Level Drill-Down）
在 `02_Weekly_CF_Engine` 下方或折叠区域，可设置一个单元格下拉框 `Select_Week`（如选择 `W5`），使用 Excel 365 动态数组函数 `VSTACK` + `FILTER` 自动拉取该周所有明细单据（日期、来源、单号、客户/供应商、流入/流出、金额），方便管理层在发现风险周时 3 秒内定位“到底是哪几笔大额采购或客户延款导致了缺口”。

---

### 3.8 `08_Reconciliation_Checks`（数据核验与异常诊断表）

在看板生效前建立 6 道强制自动化质检门禁，每一项输出 `PASS` / `WARNING` / `FAIL`：

| 检核编号 | 检核项目 | 计算与判定逻辑 | 业务意义 |
| :--- | :--- | :--- | :--- |
| **CHK-01** | **全量金额勾稽校验（Tie-Out）** | 核对 `原始导入总额` = `已归集(W0 + W1..W16 + W17+)` + `已收/已付/已取消/已去重扣减额`（容差 `< $0.01`） | 确保没有任何单据因公式断行或日期格式错误而漏算 |
| **CHK-02** | **重复单号检测** | 使用 `COUNTIF` 扫描 `Invoice_No`、`Bill_No`、`SO_No`、`PO_No` 是否存在重复行 | 防止每周粘贴数据时未清空旧数据导致双倍粘贴 |
| **CHK-03** | **关键日期缺失检测** | 统计 `Forecast_Week = "Missing_Date"` 的活跃记录数及涉及总金额 | 拦截未填预计发货日（SO）或预计收货日（PO）的“幽灵订单” |
| **CHK-04** | **供应商条款未映射预警** | 统计 `tbl_SOS_PO[Supplier]` 不在 `tbl_Vendor_Terms` 中的数量与金额 | 避免新供应商错误套用默认账期导致流出时间失真 |
| **CHK-05** | **跨系统金额倒挂检测** | 扫描 `Matched_QBO_AR_Open > Order_Value` 或 `Matched_QBO_AP_Open > PO_Amount` 的记录 | 及时发现 QBO 与 SOS 之间单号填错、含税口径不一致或变更未同步 |
| **CHK-06** | **历史逾期（W0）敞口提示** | 汇总 `W0_Overdue` 桶内的逾期 A/R 与逾期 A/P 总额 | 提醒财务人员对逾期单据填写 `Override_Pay_Date` 排入合理周次 |

---

## 4. `01_Dashboard` 管理层看板设计规范

控制在**单屏（一页 A4 横向 / 16:9 显示器全屏）**内，聚焦资金决策，杜绝冗余图表：

### 4.1 顶部状态栏与 KPI 卡片区（Row 1–6）
- **数据健康徽章（Data Health Banner）**：直接引用 `08_Reconciliation_Checks`，若全部通过显示绿色 `ALL CHECKS PASSED`，若有异常显示红色 `ACTION REQUIRED: X ISSUES FOUND` 并提示缺失金额。
- **核心 5 张 KPI 卡片**：
  1. `Beginning Cash`（当前可用银行余额）
  2. `16-Week Ending Cash`（第16周末预计余额）
  3. `Lowest Cash Balance & Week`（未来16周最低现金余额及发生周次，如 `$32,400 @ W7`）
  4. `Weeks Below Threshold`（低于安全红线的周数统计，大干0时标红）
  5. `Net Cash Flow (16W)`（总流入 vs 总流出净变动）

### 4.2 核心可视化区（Row 8–24）
- **主图（左侧 65% 宽度）—— 16周现金流组合图（Combo Chart）**：
  - 柱状图（主坐标轴）：每周 `Total Inflows`（浅绿）与 `Total Outflows`（浅红/灰红）。
  - 折线图（次坐标轴或同轴）：`Ending Cash Balance`（深蓝粗折线，带数据标签）。
  - 红色虚线：`Min Cash Threshold`（现金安全红线，一目了然看到资金何时跌破警戒线）。
- **辅图（右侧 35% 宽度）—— 预测确定性结构图（Stacked Column Chart）**：
  - 按周堆叠展示 `Confirmed Inflows` vs `Estimated Inflows`（或净流量构成），帮助 CEO 判断某一周的回款是“已开票铁定要收的钱”，还是“依赖发货进度的预计回款”。

### 4.3 底部行动清单区（Row 26–36）
- **风险周次预警摘要表**：自动高亮所有处于 `WARNING` 或 `CRITICAL` 的周次、缺口金额及当周最大流入/流出项。
- **未来 4 周 Top 5 大额待收款 & Top 5 大额待付款**：使用 `TAKE(SORT(FILTER(...)))` 自动抓取，直接支持周一早会安排“催款”与“协商延付”。

---

## 5. 每周标准化更新操作流程（Weekly SOP）

设计为**每周一上午 30–45 分钟**即可完成的标准化闭环流程：

| 步骤 | 责任人 | 操作动作 | 关键注意事项 |
| :--- | :--- | :--- | :--- |
| **Step 1** | 财务 | **滚动日期与核对实际余额** | 在 `07_Mapping_Rules` 将 `Forecast_Start_Date` 更新为本周一；填入银行最新可用余额 `Beginning_Bank_Cash` |
| **Step 2** | 财务 | **导出并粘贴 QBO 数据** | 从 QBO 导出最新 *Open Invoices* 与 *Unpaid Bills*；清空 `03_QBO_AR`、`04_QBO_AP` 左侧原始区后**选择性粘贴为数值** |
| **Step 3** | 运营/采购 | **导出并粘贴 SOS 数据** | 从 SOS 导出最新未结 *Sales Orders* 与 *Purchase Orders*；清空 `05`、`06` 左侧原始区后**粘贴为数值**（保留右侧公式列） |
| **Step 4** | 财务/运营 | **核查 `08_Reconciliation_Checks`** | 逐项消缺：补充缺失的预计发货/收货日、为新供应商补录条款、对 `W0` 逾期账单填入 `Override_Pay_Date` |
| **Step 5** | 业务负责人 | **校准重点大单假设** | 复核未来 4–8 周大额 SO 的发货把握度、大额 PO 的付款协商进度，必要时填入蓝色覆盖列 |
| **Step 6** | 管理层 | **审阅 Dashboard 与资金决策** | 查看最低现金周、切换 `Scenario_AR_Delay_Weeks = 1` 做延迟收款压力测试，制定催收或延后采购决策 |

---

## 6. POC 验证清单与分阶段实施路线图

鉴于当前尚未获取客户的真实系统导出样本，实施前必须通过 **POC（概念验证）阶段** 确认底层数据字段颗粒度。

### 6.1 POC 阶段必验 6 项数据清单（向客户收集样本导出文件）
1. **SOS Sales Orders 导出样本**：确认是否包含 `Deposit Paid / Amount Paid`、`Amount Invoiced` 及 `Expected Ship Date` 字段；若缺少，需约定在 SOS 自定义字段（Custom Fields）中维护或于 Excel 人工补录。
2. **SOS Purchase Orders 导出样本**：确认是否包含 `Prepayment Paid`、`Received Amount`（支持部分收货）、`Expected Receipt Date` 及 `Payment Terms`。
3. **跨系统主键对齐验证**：核查 QBO 发票中是否稳定回写了 SOS 的 `SO Number`，QBO 账单中是否稳定回写了 SOS 的 `PO Number`（这是自动化去重的生命线）。
4. **定金入账会计口径确认**：确认客户定金在 QBO 中是记为 *Customer Deposit / Unearned Revenue*（不影响 A/R），还是记为 *Unapplied Credit*（抵减 A/R），从而微调 `05_SOS_Sales_Orders` 的扣减公式。
5. **部分收货账单核销口径确认**：抽查 2–3 张已部分收货的 PO，核对 SOS 已收货金额与 QBO 已录入 A/P 账单金额的勾稽关系。
6. **表外固定现金流清单确认**：与客户确认工资（Payroll）、房租（Rent）、销售税/所得税、信用卡月结还款、亚马逊/电商平台结算周期（如 Amazon 14天回款）是否需要纳入 `tbl_Other_OpEx` 或单独列行。

### 6.2 三阶段交付计划（总计约 2–3 周）

| 阶段 | 周期 | 核心交付物 | 验收标准 |
| :--- | :--- | :--- | :--- |
| **Phase 1：数据诊断与 POC 原型** | 第 1 周（3–5天） | 样本数据字段映射表 + 含 20–30 条真实脱敏订单的 POC 原型文件 | 现场演示并验证：1）定金/尾款拆分准确；2）部分收货 PO 转 A/P 零重复计算；3）逾期与跨期金额 100% 勾稽 |
| **Phase 2：生产级 8 表模型交付** | 第 2 周（5天） | 完整版 8 表 Excel 模型 + 供应商条款库 + Dashboard + 6 项稽核面板 + 《每周更新操作手册》 | 使用客户最新全量数据跑通首期 16 周预测；`08_Reconciliation_Checks` 全绿通过；团队完成一次独立演练 |
| **Phase 3：进阶优化（可选）** | 第 3 周起 | `09_Forecast_vs_Actual` 预测偏差复盘模块；Power Query 一键读取 CSV 自动化清洗（免手工复制粘贴） | 连续 4 周追踪预测准确度，将收款延迟偏差量化反馈至模型参数 |

---

## 7. 关键实施风险与管理边界提醒

1. **工具能力 vs. 管理制度边界**：Excel 模型可以自动抓取缺失日期与未匹配单号，但无法替代业务团队维护准确的 `Expected Ship Date` 与 `Expected Receipt Date`。建议客户将“每周五更新 SOS 订单交期”设为采购与运营团队的固定例行动作。
2. **精准度与维护成本的平衡（Trade-offs）**：第一阶段聚焦**已发生订单（SO/PO）与已确认账款（A/R、A/P）及刚性固定支出**，不强行预测“尚未下单的未来电商自然流量销售”（如需纳入，可在 `02_Weekly_CF_Engine` 预留一行可开关的 `Estimated New Ecommerce Sales` 手工预算行，并标记为低置信度）。
3. **跨平台兼容性备注**：如果客户最终仍希望在 **Google Sheets** 中多人实时协作，本方案的 8 表架构与全部核心业务逻辑可直接复用，仅需将 `tbl_xxx[Column]` 结构化表格引用调整为标准单元格区域引用（如 `'03_QBO_AR'!$G$2:$G$2000`），并将 Excel 365 的 `VSTACK` 替换为 Google Sheets 原生数组 `{Range1; Range2}` 即可实现 100% 等效运行。