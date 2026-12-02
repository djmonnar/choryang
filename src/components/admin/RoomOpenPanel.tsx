"use client";

import { BedDouble, Loader2 } from "lucide-react";
import { useMemo, useState } from "react";
import { seedProducts } from "@/data/seedProducts";
import { formatPrice } from "@/lib/utils/format";

function localDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

interface OpenResult {
  rooms: string[];
  startDate: string;
  endDate: string;
  nights: number;
  createdSchedules: number;
  keptSchedules: number;
}

/** 일정 화면 상단: 객실(숙박) 예약을 기간 단위로 한 번에 엽니다. */
export function RoomOpenPanel({ onDone }: { onDone: () => void | Promise<void> }) {
  const rooms = useMemo(() => seedProducts.filter((product) => product.category === "stay_info"), []);
  const [roomIds, setRoomIds] = useState<string[]>(() => rooms.map((room) => room.id));
  const [startDate, setStartDate] = useState(() => localDate(new Date()));
  const [endDate, setEndDate] = useState(() => {
    const end = new Date();
    end.setMonth(end.getMonth() + 3);
    return localDate(end);
  });
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function toggleRoom(id: string) {
    setRoomIds((current) => (current.includes(id) ? current.filter((value) => value !== id) : [...current, id]));
  }

  async function openRooms() {
    if (roomIds.length === 0) {
      setError("예약을 열 객실을 하나 이상 선택해 주세요.");
      return;
    }
    if (
      !window.confirm(
        `선택한 객실 ${roomIds.length}곳을 ${startDate}부터 ${endDate}까지 매일 1실씩 예약 가능하게 엽니다. 이미 있는 날짜는 그대로 둡니다. 진행할까요?`,
      )
    )
      return;

    setBusy(true);
    setError("");
    setMessage("");
    try {
      const response = await fetch("/api/admin/rooms/open", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ roomIds, startDate, endDate }),
      });
      const data = (await response.json()) as { result?: OpenResult; error?: string };
      if (!response.ok || !data.result) throw new Error(data.error || "객실 예약을 열지 못했습니다.");
      const { result } = data;
      setMessage(
        `${result.rooms.join(", ")} · ${result.startDate} ~ ${result.endDate} (${result.nights}박): 새 회차 ${result.createdSchedules}개를 열었고, 이미 있던 ${result.keptSchedules}개는 그대로 두었습니다.`,
      );
      await onDone();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "객실 예약을 열지 못했습니다.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="mb-5 rounded-lg border border-[#e4d9c5] bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-black">
            <BedDouble className="h-5 w-5 text-[#24573a]" /> 객실 예약 한 번에 열기
          </h2>
          <p className="mt-1 text-sm text-[#5c675f]">
            객실 정보(가격·기준 인원)를 최신으로 맞추고, 기간 안의 매일 밤 객실마다 1실씩 예약 가능하게 엽니다. 체크인
            15:00 · 체크아웃 11:00. 쉬는 날은 아래 달력에서 ‘접수 마감’으로 닫으세요.
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {rooms.map((room) => (
          <label
            key={room.id}
            className={`flex cursor-pointer items-start gap-2 rounded-md border px-3 py-2.5 text-sm ${roomIds.includes(room.id) ? "border-[#24573a] bg-[#edf7f1]" : "border-[#d8cdb9]"}`}
          >
            <input
              type="checkbox"
              className="mt-1"
              checked={roomIds.includes(room.id)}
              onChange={() => toggleRoom(room.id)}
            />
            <span>
              <span className="block font-bold">{room.name}</span>
              <span className="block text-xs text-[#5c675f]">{formatPrice(room)}</span>
            </span>
          </label>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-end gap-3">
        <label className="grid gap-1 text-sm font-bold">
          시작일
          <input
            type="date"
            value={startDate}
            onChange={(event) => setStartDate(event.target.value)}
            className="rounded-md border border-[#d8cdb9] px-3 py-2 font-normal"
          />
        </label>
        <label className="grid gap-1 text-sm font-bold">
          종료일
          <input
            type="date"
            value={endDate}
            onChange={(event) => setEndDate(event.target.value)}
            className="rounded-md border border-[#d8cdb9] px-3 py-2 font-normal"
          />
        </label>
        <button
          type="button"
          onClick={openRooms}
          disabled={busy}
          className="inline-flex items-center gap-2 rounded-md bg-[#24573a] px-5 py-2.5 text-sm font-black text-white disabled:opacity-60"
        >
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <BedDouble className="h-4 w-4" />} 객실 예약 열기
        </button>
      </div>

      {error ? <p className="mt-3 rounded-md bg-red-50 px-4 py-3 text-sm font-bold text-red-700">{error}</p> : null}
      {message ? (
        <p className="mt-3 rounded-md bg-[#e9f5ee] px-4 py-3 text-sm font-bold text-[#24573a]">{message}</p>
      ) : null}
    </section>
  );
}
