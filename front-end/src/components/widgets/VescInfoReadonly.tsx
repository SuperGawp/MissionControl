// VecsInfoReadonly.tsx

"use client"

import React from "react"

export interface VescInfoProps {
  rpm?: number
  duty?: number
  mosfetTemp?: number
  motorTemp?: number
  voltage?: number
  current?: number
}

const VescInfoReadonly: React.FC<VescInfoProps> = ({
  rpm,
  duty,
  mosfetTemp,
  motorTemp,
  voltage,
  current,
}) => {
  return (
    <div className="flex h-full flex-col rounded-[10px] border-[2px] border-[#ACB3BD] bg-[#606975] text-[#F3F6FB]">
      {/* HEADER */}
      <div className="flex h-[59px] items-center px-[16px] pt-[16px] pb-0">
        <div className="flex h-[43px] w-[188px] items-center justify-center rounded-[4px] bg-[#4F5865] px-[12px] py-[8px]">
          <span className="w-full text-center font-semibold text-[20px] uppercase text-white">
            VESC INFO
          </span>
        </div>
      </div>

      {/* BODY */}
      <div className="mt-[12px] flex-1 overflow-y-auto px-[16px] pb-[16px]">
        <div className="flex flex-col gap-[12px]">
          {/* CARD */}
          <div className="rounded-[6px] border-[2px] border-[#4F5865] bg-[#525b68] px-[16px] py-[12px]">
            <InfoRow label="RPM" value={rpm} />
            <InfoRow label="Duty" value={duty} />
            <InfoRow label="MOSFET Temp" value={mosfetTemp ? `${mosfetTemp} °C` : null} />
            <InfoRow label="Motor Temp" value={motorTemp ? `${motorTemp} °C` : null} />
            <InfoRow label="Voltage" value={voltage ? `${voltage} V` : null} />
            <InfoRow label="Current" value={current ? `${current} A` : null} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default VescInfoReadonly

interface InfoRowProps {
  label: string
  value?: string | number | null
}

const InfoRow: React.FC<InfoRowProps> = ({ label, value }) => {
  return (
    <div className="flex items-center justify-between py-[4px]">
      <span className="text-[13px] text-[#D2D8E2] uppercase tracking-[0.08em]">
        {label}
      </span>
      <span className="font-mono text-[14px] text-[#F3F6FB]">
        {value ?? "—"}
      </span>
    </div>
  )
}
