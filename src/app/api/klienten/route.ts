import { getKunden, getCheckinsByKunde, getKksTestingsByKunde } from "@/lib/airtable";

export async function GET() {
  const kunden = await getKunden();
  
  const payload = await Promise.all(
    kunden.map(async (k) => {
      const checkins = await getCheckinsByKunde(k.name);
      const latestCheckin = checkins[0];
      
      const testings = await getKksTestingsByKunde(k.name);
      const latestTesting = testings[testings.length - 1]; // latest testing
      const currentKks = latestTesting ? latestTesting.score : k.kks || 0;
      
      // Determine alarm status based on keywords
      let alarmText = "Kein Alarm";
      let alarmType: "alarm-red" | "none" = "none";
      
      if (latestCheckin && latestCheckin.schmerzen) {
        const keywords = ["hüfte", "knie", "probleme", "schmerz"];
        const lower = latestCheckin.schmerzen.toLowerCase();
        const hasAlarm = keywords.some((word) => lower.includes(word));
        if (hasAlarm) {
          if (lower.includes("schmerz")) {
            alarmText = "Alarm: Schmerzmeldung";
          } else {
            alarmText = "Alarm: Befinden sinkend";
          }
          alarmType = "alarm-red";
        }
      }

      return {
        id: k.id,
        name: k.name,
        discipline:
          k.name === "Yvonne Gottschlich"
            ? "Triathlon / Pro Athlete"
            : k.name === "Alexander Vance"
            ? "Pro Marathoner"
            : "Hyrox Elite",
        lastCheckInDate: latestCheckin
          ? new Date(latestCheckin.date.replace(" ", "T")).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })
          : "No check-in",
        lastCheckInTime: latestCheckin
          ? new Date(latestCheckin.date.replace(" ", "T")).toLocaleTimeString("en-US", {
              hour: "2-digit",
              minute: "2-digit",
            })
          : "",
        kks: currentKks,
        trend:
          k.name === "Elena Rodriguez"
            ? "up"
            : k.name === "Alexander Vance"
            ? "down"
            : "stable",
        trendValue:
          k.name === "Elena Rodriguez"
            ? "4.2%"
            : k.name === "Alexander Vance"
            ? "12%"
            : "Stable",
        alarmText,
        alarmType,
        avatar:
          k.name === "Yvonne Gottschlich"
            ? "https://lh3.googleusercontent.com/aida-public/AB6AXuDiH3eBHYnHKvM66eHmyOhgQMWP_NiXkhoRpgUi6sTlJPC5IoMLwCkNY0e7sWe5DrvY0EXz5CVPTj85-1q83uBhDK0GTqhUG7R6dB5zsZI7-YIGK41hY-DZ3oh7osMx8I4npU1cg0kYRsu56jwXl6KY3LW83k8HHkNrNXEMKrOvUm0TsW2fsVVWGgRol1y4RlEdQlFfX2ovJEZgOR4w1mwYJMfPFvz005UDnU5BcpasZrIsEoxkqSS_-Q"
            : k.name === "Alexander Vance"
            ? "https://lh3.googleusercontent.com/aida-public/AB6AXuDGbEGRHdoyStGQPHZfucAJA2XcvucN7AbBhSpYWMH0eGACGjrkJFuo4OkhonpXoF_fZFIn5rJAOO8Rfg2DatlQ78tsMpw7KrxABx6OAZ-pWmdXrV7k9EXX9xQyYUoqKF2UegitSrIChZEE81rrigAKfdIPHOBmqdxsKG6D_ih0YUGm02oNny7ND48rEbcSHTun6KIKrk_LXo_74oql9YmR954kTBjd0htT0yNwX2Cg0V7_6wiHapSwwg"
            : "https://lh3.googleusercontent.com/aida-public/AB6AXuBgXOIXWR8Gi9FZj9I-DWkUg_Fm2uYJcYqkko-le9uXlBIihH-nJGo-vG8IufesxQ8YvagEQo_WiMRdySmfUQME9w1fu_8t2yFx5vddx6qi9s5zBE0pEXEUFYSgEMi1aakOMHriP72GddbNBGIM2QtDswnT5IcqLMMWlJ7cj9ibEvc4YXRIJNSSs9_t6UjwC6jpiheDsdokGKK1pA1C03pDj5k4QISLZgys3O74hLpdSQGeM1sCSEh_ew",
        coach: k.coach,
        start: k.start,
      };
    })
  );

  return Response.json(payload);
}
