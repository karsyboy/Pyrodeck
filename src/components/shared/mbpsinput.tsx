import { FC } from "react";
import { TextInput } from "./textinput";

/** A bitrate in Kbps as the Mbps text the field shows: 1500 → "1.5". */
export function formatMbps(kbps: number | null): string {
  return kbps === null || !Number.isFinite(kbps) ? "" : `${Math.round(kbps) / 1000}`;
}

/** Mbps text as Kbps, within the setting's Kbps range. Kbps is what Pyrolight stores. */
export function parseMbps(
  text: string,
  minKbps?: number,
  maxKbps?: number
): { success: true; value: number } | { success: false; error: string } {
  const trimmed = text.trim();
  const mbps = Number(trimmed);
  if (trimmed === "" || !Number.isFinite(mbps)) {
    return { success: false, error: "Enter a number of Mbps, for example 150 or 1.5." };
  }
  const kbps = Math.round(mbps * 1000);
  const low = typeof minKbps === "number" ? minKbps : null;
  const high = typeof maxKbps === "number" && maxKbps > 0 ? maxKbps : null;
  if ((low !== null && kbps < low) || (high !== null && kbps > high)) {
    if (low !== null && high !== null) {
      return { success: false, error: `Must be between ${formatMbps(low)} and ${formatMbps(high)} Mbps.` };
    }
    return low !== null ?
        { success: false, error: `Must be at least ${formatMbps(low)} Mbps.` } :
        { success: false, error: `Must be at most ${formatMbps(high)} Mbps.` };
  }
  return { success: true, value: kbps };
}

interface Props {
  disabled?: boolean;
  /** The bitrate in Kbps. */
  value: number | null;
  minKbps?: number;
  maxKbps?: number;
  /** Receives Kbps. */
  setValue: (kbps: number) => void;
}

/** Edits a Kbps bitrate in Mbps, with decimals (1.5 = 1500 Kbps). */
export const MbpsInput: FC<Props> = ({ disabled, value, minKbps, maxKbps, setValue }) => (
  <TextInput<number>
    disabled={disabled}
    value={formatMbps(value)}
    setValue={setValue}
    convert={(text) => parseMbps(text, minKbps, maxKbps)}
  />
);
