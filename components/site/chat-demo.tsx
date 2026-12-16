const msgs = [
  { me: false, name: "Client", text: "Know anyone who can run social and a page for a launch?" },
  { me: true, name: "Philip Oladele", text: "That is the studio. Social, UI/UX, trailers. Scorecard first. Then we pick the plan." },
  { me: false, name: "Client", text: "How fast?" },
  { me: true, name: "Philip Oladele", text: "Trailer in days. Sprint in two weeks. Site on a timeline you choose on the form." },
  { me: false, name: "Client", text: "Send me the start link." },
  { me: true, name: "Philip Oladele", text: "philipoladele.com/contact. Get started on the right." },
];

export function ChatDemo() {
  return (
    <div className="space-y-4 rounded-3xl border border-border bg-card p-5">
      {msgs.map((m, i) => (
        <div key={i} className={`flex items-end gap-3 ${m.me ? "flex-row-reverse" : ""}`}>
          {m.me
            // eslint-disable-next-line @next/next/no-img-element
            ? <img src="/philip-oladele.jpg" alt="" className="h-9 w-9 rounded-full object-cover" />
            : <div className="grid h-9 w-9 place-items-center rounded-full bg-muted text-xs">CL</div>}
          <div className={m.me ? "text-right" : ""}>
            <p className="mb-1 text-xs text-muted-foreground">{m.name}</p>
            <p className={`inline-block max-w-xs rounded-2xl px-4 py-2.5 text-left text-sm ${m.me ? "bg-primary text-primary-foreground" : "bg-muted"}`}>{m.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
