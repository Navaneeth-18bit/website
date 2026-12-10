import {useEffect, useMemo} from 'react'
import {Stack, Text} from '@sanity/ui'
import {set, useFormValue} from 'sanity'
import type {BooleanInputProps, NumberInputProps} from 'sanity'

type GrossField = 'grossRevenue' | 'grossExpense' | 'grossProfit'

const manualFields: Record<GrossField, string> = {
  grossRevenue: 'grossRevenueManual',
  grossExpense: 'grossExpenseManual',
  grossProfit: 'grossProfitManual',
}

function sumField(rows: unknown, field: 'revenue' | 'expense'): number {
  if (!Array.isArray(rows)) return 0
  return rows.reduce<number>((sum, row) => {
    if (!row || typeof row !== 'object') return sum
    const amount = (row as Record<string, unknown>)[field]
    return sum + (typeof amount === 'number' ? amount : 0)
  }, 0)
}

export function createCalculatedFinancialInput(field: GrossField) {
  function CalculatedFinancialInput(props: NumberInputProps) {
    const {value, onChange, renderDefault, readOnly} = props
    const events = useFormValue(['events'])
    const manual = useFormValue([manualFields[field]])
    const revenue = useMemo(() => sumField(events, 'revenue'), [events])
    const expense = useMemo(() => sumField(events, 'expense'), [events])
    const calculated =
      field === 'grossRevenue' ? revenue : field === 'grossExpense' ? expense : revenue - expense
    const isManual = manual === true || (manual === undefined && value !== undefined)

    useEffect(() => {
      if (!isManual && value !== calculated) onChange(set(calculated))
    }, [calculated, isManual, onChange, value])

    return (
      <Stack gap={2}>
        {renderDefault({...props, readOnly: readOnly || !isManual})}
        <Text size={1} muted>
          {isManual
            ? 'Manual amount. Turn off the option below to calculate this total from event entries.'
            : `Calculated from event entries: ₹${calculated.toLocaleString('en-IN')}. Turn on the option below to enter a manual amount.`}
        </Text>
      </Stack>
    )
  }

  CalculatedFinancialInput.displayName = `Calculated${field[0].toUpperCase()}${field.slice(1)}Input`
  return CalculatedFinancialInput
}

export function createManualOverrideInput(field: GrossField) {
  function ManualOverrideInput(props: BooleanInputProps) {
    const {onChange, value, renderDefault} = props
    const amount = useFormValue([field])

    useEffect(() => {
      if (value === undefined && typeof amount === 'number') onChange(set(true))
    }, [amount, onChange, value])

    return renderDefault(props)
  }

  ManualOverrideInput.displayName = `Manual${field[0].toUpperCase()}${field.slice(1)}Input`
  return ManualOverrideInput
}
