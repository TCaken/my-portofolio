import { describe, it, expect } from 'vitest'
import { computeSGCPFAndTax, taxOnChargeableIncome, CPF_OW_CEILING_MONTHLY } from './sg-cpf-tax'

describe('CPF (2026, age 55 and below)', () => {
  it('uses the $8,000 Ordinary Wage ceiling', () => {
    expect(CPF_OW_CEILING_MONTHLY).toBe(8_000)
    const { cpf } = computeSGCPFAndTax({ monthlySalary: 10_000 })
    expect(cpf.monthly.ow).toBe(8_000)
    expect(cpf.monthly.employee).toBe(1_600) // 20%
    expect(cpf.monthly.employer).toBe(1_360) // 17%
  })

  it('caps bonus CPF at the $102,000 annual wage ceiling', () => {
    // OW for the year = 8,000 x 12 = 96,000, so only 6,000 of the bonus attracts CPF
    const { cpf } = computeSGCPFAndTax({ monthlySalary: 10_000, annualBonus: 20_000 })
    expect(cpf.annual.bonus.employee).toBe(1_200)
    expect(cpf.annual.totalEmployee).toBe(20_400)
  })

  it('takes no CPF for EP holders', () => {
    const { cpf } = computeSGCPFAndTax({ monthlySalary: 10_000, noCPF: true })
    expect(cpf.annual.totalEmployee).toBe(0)
  })
})

describe('Resident income tax (YA 2024 onwards rates, no rebate)', () => {
  it('matches the IRAS cumulative tax at band edges', () => {
    expect(taxOnChargeableIncome(30_000).taxBeforeRebate).toBe(200)
    expect(taxOnChargeableIncome(80_000).taxBeforeRebate).toBe(3_350)
    expect(taxOnChargeableIncome(500_000).taxBeforeRebate).toBe(84_150)
    expect(taxOnChargeableIncome(1_000_000).taxBeforeRebate).toBe(199_150)
  })

  it('applies no personal tax rebate', () => {
    const tax = taxOnChargeableIncome(50_000)
    expect(tax.rebate).toBe(0)
    expect(tax.taxPayable).toBe(tax.taxBeforeRebate)
  })

  it('works through a full example: $6,000/month, $12,000 bonus', () => {
    const r = computeSGCPFAndTax({ monthlySalary: 6_000, annualBonus: 12_000 })
    // Gross 84,000; employee CPF 20% of 84,000 = 16,800; chargeable = 84,000 - 16,800 - 1,000 relief = 66,200
    expect(r.cpf.annual.totalEmployee).toBe(16_800)
    expect(r.income.chargeableIncome).toBe(66_200)
    // 550 on first 40,000 + 7% of 26,200 = 1,834 → 2,384
    expect(r.tax.taxPayable).toBe(2_384)
  })
})

describe('Tax bracket display', () => {
  it('reports clean percentage rates', () => {
    const rates = taxOnChargeableIncome(100_000).brackets.map((b) => b.rate)
    expect(rates).toEqual([0, 2, 3.5, 7, 11.5])
  })
})
