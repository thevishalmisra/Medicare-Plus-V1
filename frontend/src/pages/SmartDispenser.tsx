import { useEffect, useMemo, useState } from "react";
import { Bell, Check, Clock, Pill, ScanText } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { api, errorMessage } from "@/lib/api";

interface ScheduleItem {
  id?: string;
  name: string;
  dosage: string;
  frequency: string;
  timeSlots: string[];
  taken?: boolean[];
}

const example = "Metformin 500mg twice daily\nVitamin D 1000units once daily";

export default function SmartDispenser() {
  const [text, setText] = useState("");
  const [drafts, setDrafts] = useState<ScheduleItem[]>([]);
  const [medications, setMedications] = useState<ScheduleItem[]>([]);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadSchedule = () => api<ScheduleItem[]>("/medications").then(setMedications);
  useEffect(() => { void loadSchedule().catch((reason) => setError(errorMessage(reason))); }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (Notification.permission !== "granted") return;
      const now = new Date();
      const time = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
      medications.forEach((medication) => {
        if (medication.timeSlots.includes(time)) {
          new Notification(`Time to take ${medication.name}`, { body: `${medication.dosage} · ${medication.frequency}` });
        }
      });
    }, 60_000);
    return () => window.clearInterval(timer);
  }, [medications]);

  const scheduled = useMemo(() => medications.filter((item) => item.timeSlots.length), [medications]);

  async function parse() {
    if (!text.trim() || busy) return;
    setBusy(true); setError(""); setMessage("");
    try {
      const result = await api<ScheduleItem[]>("/prescriptions/parse", "POST", { text });
      setDrafts(result);
      if (!result.length) setError(`No medicines matched. Try a line such as: ${example}`);
    } catch (reason) { setError(errorMessage(reason)); }
    finally { setBusy(false); }
  }

  async function saveSchedule() {
    if (!drafts.length || busy) return;
    setBusy(true); setError("");
    try {
      await Promise.all(drafts.map((item) => api("/medications", "POST", { ...item, type: "tablet", purpose: "" })));
      await loadSchedule();
      setDrafts([]); setText(""); setMessage("Medication schedule saved to MediCare+.");
    } catch (reason) { setError(errorMessage(reason)); }
    finally { setBusy(false); }
  }

  async function toggleDose(medication: ScheduleItem, index: number) {
    if (!medication.id) return;
    try {
      const updated = await api<ScheduleItem>(`/medications/${encodeURIComponent(medication.id)}/doses/${index}`, "PATCH", { taken: !medication.taken?.[index] });
      setMedications((items) => items.map((item) => item.id === updated.id ? updated : item));
    } catch (reason) { setError(errorMessage(reason)); }
  }

  async function enableNotifications() {
    if (!("Notification" in window)) return setError("This browser does not support notifications.");
    const permission = await Notification.requestPermission();
    setMessage(permission === "granted" ? "Dose reminders are enabled." : "Notifications were not enabled.");
  }

  return <div className="min-h-screen bg-background text-foreground">
    <Header isAuthenticated userType="patient" />
    <main className="app-main py-10">
      <div className="container mx-auto max-w-6xl space-y-8 px-4">
        <div>
          <Badge className="mb-3">SPD integrated</Badge>
          <h1 className="text-3xl font-bold">Smart pill dispenser</h1>
          <p className="mt-2 text-muted-foreground">Convert prescription text into a daily schedule, receive browser reminders, and record each dose.</p>
        </div>
        {error && <Alert variant="destructive"><AlertTitle>Could not complete that action</AlertTitle><AlertDescription>{error}</AlertDescription></Alert>}
        {message && <Alert><Check className="h-4 w-4" /><AlertTitle>Updated</AlertTitle><AlertDescription>{message}</AlertDescription></Alert>}
        <div className="grid gap-6 lg:grid-cols-2">
          <Card><CardHeader><CardTitle className="flex gap-2"><ScanText /> Build a schedule</CardTitle><CardDescription>Enter one medicine per line. Always verify generated times with the prescription or clinician.</CardDescription></CardHeader>
            <CardContent className="space-y-4"><Textarea value={text} onChange={(event) => setText(event.target.value)} rows={7} placeholder={example} />
              <Button onClick={parse} disabled={busy || !text.trim()}>{busy ? "Working…" : "Parse prescription"}</Button>
              {drafts.map((item, itemIndex) => <div key={itemIndex} className="space-y-3 rounded-lg border p-4">
                <div className="grid gap-3 sm:grid-cols-2"><Input aria-label="Medicine name" value={item.name} onChange={(event) => setDrafts((items) => items.map((entry, index) => index === itemIndex ? { ...entry, name: event.target.value } : entry))} /><Input aria-label="Dosage" value={item.dosage} onChange={(event) => setDrafts((items) => items.map((entry, index) => index === itemIndex ? { ...entry, dosage: event.target.value } : entry))} /></div>
                <p className="text-sm text-muted-foreground">{item.frequency} · {item.timeSlots.join(", ")}</p>
              </div>)}
              {!!drafts.length && <Button onClick={saveSchedule} disabled={busy}>Save all to my medications</Button>}
            </CardContent></Card>
          <Card><CardHeader><CardTitle className="flex gap-2"><Bell /> Reminders</CardTitle><CardDescription>Notifications work while MediCare+ is open in this browser.</CardDescription></CardHeader><CardContent><Button variant="outline" onClick={enableNotifications}>Enable browser reminders</Button></CardContent></Card>
        </div>
        <Card><CardHeader><CardTitle className="flex gap-2"><Pill /> Today’s dispenser schedule</CardTitle><CardDescription>Tap a dose after it has been taken.</CardDescription></CardHeader><CardContent className="space-y-4">
          {!scheduled.length && <p className="text-sm text-muted-foreground">No scheduled medication yet. Build a schedule above.</p>}
          {scheduled.map((medication) => <div key={medication.id} className="rounded-lg border p-4"><div className="mb-3"><h2 className="font-semibold">{medication.name} <span className="font-normal text-muted-foreground">{medication.dosage}</span></h2><p className="text-sm text-muted-foreground">{medication.frequency}</p></div><div className="flex flex-wrap gap-2">{medication.timeSlots.map((time, index) => <Button key={time} variant={medication.taken?.[index] ? "default" : "outline"} onClick={() => toggleDose(medication, index)}><Clock className="mr-2 h-4 w-4" />{time}{medication.taken?.[index] ? " · Taken" : ""}</Button>)}</div></div>)}
        </CardContent></Card>
      </div>
    </main><Footer />
  </div>;
}
