"use client"

import * as React from "react"
import { Legend, ResponsiveContainer, Tooltip, type TooltipProps } from "recharts"
import type { NameType, ValueType } from "recharts/types/component/DefaultTooltipContent"

export type ChartConfig = Record<
  string,
  {
    label: string
    color?: string
  }
>

interface ChartContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  config: ChartConfig
}

export function ChartContainer({ config, children, className, ...props }: ChartContainerProps) {
  // Create CSS variables for chart colors
  const style = React.useMemo(() => {
    return Object.entries(config).reduce(
      (acc, [key, value]) => {
        if (value.color) {
          acc[`--color-${key}`] = value.color
        }
        return acc
      },
      {} as Record<string, string>,
    )
  }, [config])

  return (
    <div className={className} style={style} {...props}>
      <ResponsiveContainer width="100%" height={350}>
        {children}
      </ResponsiveContainer>
    </div>
  )
}

interface ChartTooltipContentProps {
  className?: string
  active?: boolean
  payload?: TooltipProps<ValueType, NameType>["payload"]
  label?: string
  formatter?: TooltipProps<ValueType, NameType>["formatter"]
  labelFormatter?: TooltipProps<ValueType, NameType>["labelFormatter"]
  hideLabel?: boolean
  indicator?: "line" | "dot"
}

export function ChartTooltipContent({
  className,
  active,
  payload,
  label,
  formatter,
  labelFormatter,
  hideLabel = false,
  indicator = "line",
}: ChartTooltipContentProps) {
  if (!active || !payload?.length) {
    return null
  }

  const formattedLabel = labelFormatter ? labelFormatter(label, payload) : label

  return (
    <div className={`rounded-lg border bg-background p-2 shadow-sm ${className}`}>
      {!hideLabel && formattedLabel ? <div className="mb-1 text-sm font-medium">{formattedLabel}</div> : null}
      <div className="flex flex-col gap-0.5">
        {payload.map((item, index) => {
          const formattedValue = formatter ? formatter(item.value, item.name, item, index, payload) : item.value

          return (
            <div key={`item-${index}`} className="flex items-center gap-1">
              {indicator === "line" ? (
                <div
                  className="h-0.5 w-3"
                  style={{
                    backgroundColor: item.color,
                  }}
                />
              ) : (
                <div
                  className="h-2 w-2 rounded-full"
                  style={{
                    backgroundColor: item.color,
                  }}
                />
              )}
              <span className="text-xs text-muted-foreground">{item.name}:</span>
              <span className="text-xs font-medium">{formattedValue}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

interface ChartLegendContentProps {
  className?: string
  payload?: Array<{
    value: string
    color: string
    inactive: boolean
  }>
  onClick?: (value: string) => void
}

export function ChartLegendContent({ className, payload, onClick }: ChartLegendContentProps) {
  if (!payload?.length) {
    return null
  }

  return (
    <div className={`flex flex-wrap items-center justify-center gap-4 ${className}`}>
      {payload.map((item, index) => (
        <div
          key={`item-${index}`}
          className="flex items-center gap-1"
          onClick={() => onClick?.(item.value)}
          style={{
            cursor: onClick ? "pointer" : "default",
            opacity: item.inactive ? 0.5 : 1,
          }}
        >
          <div
            className="h-2 w-2 rounded-full"
            style={{
              backgroundColor: item.color,
            }}
          />
          <span className="text-xs font-medium">{item.value}</span>
        </div>
      ))}
    </div>
  )
}

export const ChartLegend = Legend
export const ChartTooltip = Tooltip
