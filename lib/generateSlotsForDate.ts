const generateSlotsForDate = useCallback(
    (date: Date): GeneratedSlot[] => {
        if (!weeklySchedule || !Array.isArray(weeklySchedule)) return [];

        const dateStr = formatDateString(date);
        const override = dateOverrides?.find((o: any) => o.date === dateStr);

        let slotsList: GeneratedSlot[] = [];

        const currentTz = safeTimezone(timezone || "Asia/Dhaka");
        const now = new Date();
        const todayStr = new Intl.DateTimeFormat("en-CA", {
            timeZone: currentTz,
        }).format(now);
        const isToday = dateStr === todayStr;

        const timeParts = new Intl.DateTimeFormat("en-US", {
            timeZone: currentTz,
            hour: "numeric",
            minute: "numeric",
            hour12: false,
        }).formatToParts(now);

        const currentH = Number(
            timeParts.find((p) => p.type === "hour")?.value || 0
        );
        const currentM = Number(
            timeParts.find((p) => p.type === "minute")?.value || 0
        );
        const currentMinutes = currentH * 60 + currentM;

        if (override) {
            if (override.isUnavailable) {
                return [];
            }
            if (Array.isArray(override.intervals) && override.intervals.length > 0) {
                for (const interval of override.intervals) {
                    const generated = generateSlotsFromInterval(
                        interval.startTime,
                        interval.endTime,
                        meetingDuration
                    );
                    slotsList.push(...generated);
                }
            }
        } else {
            const dayName = getDayName(date);
            const daySchedule = weeklySchedule.find(
                (s: WeeklyScheduleProps) => s.day?.toLowerCase() === dayName
            );

            if (!daySchedule || !daySchedule.isEnabled) {
                return [];
            }

            if (Array.isArray(daySchedule.slots) && daySchedule.slots.length > 0) {
                for (const rawSlot of daySchedule.slots) {
                    const parsed = parseSlotEntry(rawSlot, meetingDuration);
                    slotsList.push(...parsed);
                }
            }

            if (
                slotsList.length === 0 &&
                Array.isArray(daySchedule.intervals) &&
                daySchedule.intervals.length > 0
            ) {
                for (const interval of daySchedule.intervals) {
                    const generated = generateSlotsFromInterval(
                        interval.startTime,
                        interval.endTime,
                        meetingDuration
                    );
                    slotsList.push(...generated);
                }
            }
        }

        if (isToday) {
            slotsList = slotsList.map((slot) => {
                const [h, m] = slot.startTime.split(":").map(Number);
                const slotMinutes = h * 60 + m;
                if (slotMinutes <= currentMinutes) {
                    return { ...slot, available: false };
                }
                return slot;
            });
        }

        return slotsList;
    },
    [weeklySchedule, dateOverrides, meetingDuration, timezone]
);