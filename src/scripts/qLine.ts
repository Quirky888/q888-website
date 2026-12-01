// Q-Line: reveals the faint city under the map around the pointer, shows each station's note,
// rides a train along the tracks (through Home) before opening a page, and opens the hidden
// station only when a visitor reaches its door.
import { hiddenStation, routeAliases } from "../data/qLine";

const VIEW_W = 680;
const VIEW_H = 560;
const TRAIL_MS = 3200;
const MIN_STEP = 14;
const SPEED = 300; // map units per second
const DWELL = 90; // a short stop at the interchange, in map units
const WALK_SPEED = 60; // map units per second, for the turtle and its mushroom
const FOLLOW_GAP = 46; // how far behind the turtle the mushroom walks, in map units
const CAR_SPEED = 26; // map units per second: the little car on the dashed road is slow on purpose
const BUMPS = 5; // bumps on the road to a station that is still being built

type Pt = [number, number];
interface GraphData {
  lines: { id: string; paths: Pt[][] }[];
  stations: { id: string; x: number; y: number; href?: string }[];
  home: { x: number; y: number };
  current: { x: number; y: number };
  /** Dashed roads that end at a station with a page: the train stops at the first point, a car drives on. */
  spurs?: { id: string; path: Pt[] }[];
}

let cleanup: (() => void) | null = null;

export function destroyQLine() {
  cleanup?.();
  cleanup = null;
}

// --- Track graph -------------------------------------------------------------
const key = (p: Pt) => `${p[0]},${p[1]}`;

function onSegment(p: Pt, a: Pt, b: Pt): boolean {
  const cross = (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]);
  if (cross !== 0) return false;
  return p[0] >= Math.min(a[0], b[0]) && p[0] <= Math.max(a[0], b[0]) && p[1] >= Math.min(a[1], b[1]) && p[1] <= Math.max(a[1], b[1]);
}

function buildGraph(data: GraphData) {
  const nodes = new Map<string, Pt>();
  const addNode = (p: Pt) => nodes.set(key(p), p);
  data.lines.forEach((line) => line.paths.forEach((path) => path.forEach(addNode)));
  data.stations.forEach((station) => addNode([station.x, station.y]));

  const adjacency = new Map<string, { to: string; length: number }[]>();
  const link = (a: Pt, b: Pt) => {
    const length = Math.hypot(a[0] - b[0], a[1] - b[1]);
    if (!adjacency.has(key(a))) adjacency.set(key(a), []);
    if (!adjacency.has(key(b))) adjacency.set(key(b), []);
    adjacency.get(key(a))!.push({ to: key(b), length });
    adjacency.get(key(b))!.push({ to: key(a), length });
  };

  data.lines.forEach((line) =>
    line.paths.forEach((path) => {
      for (let i = 0; i < path.length - 1; i++) {
        const a = path[i];
        const b = path[i + 1];
        // Every station or junction lying on this stretch splits it.
        const along = [...nodes.values()]
          .filter((p) => onSegment(p, a, b))
          .sort((p, q) => Math.hypot(p[0] - a[0], p[1] - a[1]) - Math.hypot(q[0] - a[0], q[1] - a[1]));
        for (let j = 0; j < along.length - 1; j++) link(along[j], along[j + 1]);
      }
    }),
  );

  return { nodes, adjacency };
}

function shortestRoute(graph: ReturnType<typeof buildGraph>, from: Pt, to: Pt): Pt[] | null {
  const start = key(from);
  const goal = key(to);
  const dist = new Map<string, number>([[start, 0]]);
  const prev = new Map<string, string>();
  const open = new Set<string>([start]);

  while (open.size) {
    let current = "";
    let best = Infinity;
    open.forEach((id) => {
      const d = dist.get(id) ?? Infinity;
      if (d < best) {
        best = d;
        current = id;
      }
    });
    open.delete(current);
    if (current === goal) break;
    for (const edge of graph.adjacency.get(current) ?? []) {
      const next = best + edge.length;
      if (next < (dist.get(edge.to) ?? Infinity)) {
        dist.set(edge.to, next);
        prev.set(edge.to, current);
        open.add(edge.to);
      }
    }
  }

  if (!dist.has(goal)) return null;
  const route: Pt[] = [];
  for (let id: string | undefined = goal; id; id = prev.get(id)) route.unshift(graph.nodes.get(id)!);
  return route;
}

export function initQLine() {
  destroyQLine();

  const root = document.querySelector<HTMLElement>("[data-qline]");
  const svg = root?.querySelector<SVGSVGElement>("svg");
  const trail = svg?.querySelector<SVGGElement>("[data-ql-trail]");
  const caption = root?.querySelector<HTMLElement>("[data-ql-caption]");
  if (!root || !svg || !trail || !caption) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let defaultCaption = caption.dataset.default ?? "";
  const timers: number[] = [];
  const stop = new AbortController();
  const on = { signal: stop.signal };

  // Reduced motion: no trail, the city simply rests at low opacity.
  if (reduceMotion) root.classList.add("is-static");

  // --- Reveal trail -------------------------------------------------------
  type Point = { x: number; y: number; t: number };
  let points: Point[] = [];
  let last: [number, number] | null = null;
  let frame = 0;

  function paint(now: number) {
    points = points.filter((p) => now - p.t < TRAIL_MS);
    trail!.innerHTML = points
      .map((p) => {
        const age = 1 - (now - p.t) / TRAIL_MS;
        return (
          `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="105" fill="#fff" opacity="${(0.3 * age).toFixed(2)}"/>` +
          `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="70" fill="#fff" opacity="${(0.7 * age).toFixed(2)}"/>`
        );
      })
      .join("");
    frame = points.length ? requestAnimationFrame(paint) : 0;
  }

  function reveal(x: number, y: number) {
    if (reduceMotion) return;
    if (last && Math.hypot(x - last[0], y - last[1]) < MIN_STEP) return;
    last = [x, y];
    points.push({ x, y, t: performance.now() });
    if (!frame) frame = requestAnimationFrame(paint);
  }

  svg.addEventListener(
    "pointermove",
    (event) => {
      const rect = svg.getBoundingClientRect();
      reveal(((event.clientX - rect.left) * VIEW_W) / rect.width, ((event.clientY - rect.top) * VIEW_H) / rect.height);
    },
    on,
  );

  // A short hint on arrival: a sweep along the Spore line shows what the map does.
  if (!reduceMotion) {
    const sweep: Pt[] = [[340, 290], [200, 290], [170, 290], [140, 230], [140, 170]];
    let step = 0;
    for (let i = 0; i < sweep.length - 1; i++) {
      for (let k = 0; k < 8; k++) {
        const [x1, y1] = sweep[i];
        const [x2, y2] = sweep[i + 1];
        timers.push(window.setTimeout(() => reveal(x1 + ((x2 - x1) * k) / 8, y1 + ((y2 - y1) * k) / 8), 500 + step++ * 55));
      }
    }
  }

  // --- Captions -----------------------------------------------------------
  function say(text: string) {
    caption!.textContent = text;
  }

  root.querySelectorAll<SVGElement>("[data-ql-note]").forEach((station) => {
    const text = `${station.dataset.qlName}. ${station.dataset.qlNote}`;
    station.addEventListener("pointerenter", () => say(text), on);
    station.addEventListener("focus", () => say(text), on);
    station.addEventListener("pointerleave", () => say(defaultCaption), on);
    station.addEventListener("blur", () => say(defaultCaption), on);
  });

  // --- The end of the page: the service board and the ticket ----------------
  let boardObserver: IntersectionObserver | null = null;
  const board = document.querySelector<HTMLElement>("[data-ql-board]");
  if (board) {
    const list = board.querySelector<HTMLElement>(".ql-status");
    const rows = [...board.querySelectorAll<HTMLElement>(".ql-status-row")];
    const desktop = window.matchMedia("(min-width: 768px)");
    const dimmable = [...svg.querySelectorAll<SVGElement>("[data-line]")];
    let focused = "";

    // Choosing a line on the board shows only that line on the map. Only where the map is shown.
    const setFocus = (id: string) => {
      focused = id;
      root.classList.toggle("has-focus", Boolean(id));
      dimmable.forEach((element) => element.classList.toggle("is-dim", Boolean(id) && element.dataset.line !== id));
      rows.forEach((row) => row.hasAttribute("aria-pressed") && row.setAttribute("aria-pressed", String(Boolean(id) && row.dataset.line === id)));
    };
    const sync = () => {
      const live = desktop.matches;
      list?.classList.toggle("is-live", live);
      rows.forEach((row) => {
        if (live) {
          row.setAttribute("role", "button");
          row.tabIndex = 0;
          row.setAttribute("aria-pressed", String(focused === row.dataset.line));
        } else {
          row.removeAttribute("role");
          row.removeAttribute("tabindex");
          row.removeAttribute("aria-pressed");
        }
      });
      if (!live && focused) setFocus("");
    };
    const choose = (row: HTMLElement) => {
      if (!desktop.matches) return;
      const next = focused === row.dataset.line ? "" : (row.dataset.line ?? "");
      setFocus(next);
      if (next) svg.scrollIntoView({ block: "center", behavior: reduceMotion ? "auto" : "smooth" });
    };
    sync();
    desktop.addEventListener("change", sync, on);
    rows.forEach((row) => {
      row.addEventListener("click", () => choose(row), on);
      row.addEventListener(
        "keydown",
        (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            choose(row);
          }
        },
        on,
      );
    });
    document.addEventListener("keydown", (event) => event.key === "Escape" && focused && setFocus(""), on);

    // The board "refreshes": a time stamp, and the states flip into place once when the board comes into view.
    const time = board.querySelector<HTMLElement>("[data-ql-board-time]");
    const stamp = () => {
      if (time) time.textContent = `Refreshed ${new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}`;
    };
    stamp();
    timers.push(window.setInterval(stamp, 30000));

    if (!reduceMotion && "IntersectionObserver" in window) {
      const letters = "ABCDEFGHIJKLMNOPRSTUVWXYZ";
      const flap = (element: HTMLElement) => {
        const text = element.textContent ?? "";
        let frameNo = 0;
        const id = window.setInterval(() => {
          frameNo++;
          element.textContent = [...text].map((char, index) => (char === " " || index < frameNo - 3 ? char : letters[Math.floor(Math.random() * letters.length)])).join("");
          if (frameNo >= text.length + 3) {
            window.clearInterval(id);
            element.textContent = text;
          }
        }, 38);
        timers.push(id);
      };
      boardObserver = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        boardObserver?.disconnect();
        board.querySelectorAll<HTMLElement>("[data-ql-flap]").forEach(flap);
      }, { threshold: 0.5 });
      boardObserver.observe(board);
    }
  }

  // The conditions are open on a larger screen and folded on a phone. Only the change of screen size
  // sets this, so a visitor's own opening and closing is never undone.
  const termsBox = document.querySelector<HTMLDetailsElement>("[data-ql-terms-box]");
  if (termsBox) {
    const wide = window.matchMedia("(min-width: 768px)");
    const fit = () => {
      termsBox.open = wide.matches;
    };
    fit();
    wide.addEventListener("change", fit, on);
  }

  // The station list is folded on a phone and always open on a larger screen.
  const allBox = document.querySelector<HTMLDetailsElement>("[data-ql-all]");
  if (allBox) {
    const wideAll = window.matchMedia("(min-width: 768px)");
    const fitAll = () => {
      allBox.open = wideAll.matches;
    };
    fitAll();
    wideAll.addEventListener("change", fitAll, on);
  }

  // The ticket carries today's date, read from the visitor's own clock. Nothing is sent anywhere.
  const now = new Date();
  const ticketDate = document.querySelector<HTMLElement>("[data-ql-ticket-date]");
  if (ticketDate) ticketDate.textContent = now.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

  // --- The train ----------------------------------------------------------
  const graphData = JSON.parse(root.dataset.graph ?? "null") as GraphData | null;
  const graph = graphData ? buildGraph(graphData) : null;
  const routeLayer = svg.querySelector<SVGGElement>("[data-ql-route]");
  const routeTrail = routeLayer?.querySelector<SVGPolylineElement>(".ql-route-trail");
  const train = routeLayer?.querySelector<SVGCircleElement>(".ql-train");
  const homeStation = svg.querySelector<SVGElement>(".ql-home");
  const turtle = routeLayer?.querySelector<SVGGElement>("[data-ql-turtle]");
  const car = routeLayer?.querySelector<SVGGElement>("[data-ql-car]");
  let origin: Pt = graphData ? [graphData.current.x, graphData.current.y] : [0, 0];
  let riding = false;
  const hint = document.querySelector<HTMLElement>("[data-ql-hint]");

  // "You are here" follows the visitor: if they came from a page of this site, that page's
  // station is marked, and the train leaves from it. Otherwise the marker stays on Q-Line.
  function stationFromReferrer(): string | null {
    if (!graphData) return null;
    // A link can name its own station: /q-line/#from-contact. It is validated against the registry,
    // and works even when the browser sends no referrer.
    const named = window.location.hash.startsWith("#from-") ? window.location.hash.slice("#from-".length) : "";
    if (named && graphData.stations.some((station) => station.id === named)) return named;
    if (!document.referrer) return null;
    let from: URL;
    try {
      from = new URL(document.referrer);
    } catch {
      return null;
    }
    if (from.origin !== window.location.origin) return null;
    const path = from.pathname.endsWith("/") ? from.pathname : `${from.pathname}/`;
    if (routeAliases[path]) return routeAliases[path];
    let best: { id: string; length: number } | null = null;
    for (const station of graphData.stations) {
      if (!station.href) continue;
      const matches = station.href === "/" ? path === "/" : path.startsWith(station.href);
      if (matches && (!best || station.href.length > best.length)) best = { id: station.id, length: station.href.length };
    }
    return best?.id ?? null;
  }

  function markHere(id: string) {
    const station = graphData?.stations.find((item) => item.id === id);
    const element = root!.querySelector<SVGElement>(`[data-ql-id="${id}"]`);
    if (!station || !element) return;
    if (element.classList.contains("is-here")) {
      showArrival(element);
      return;
    }

    origin = [station.x, station.y];
    const previous = root!.querySelector(".ql-station.is-here");
    previous?.classList.remove("is-here");
    previous?.querySelector(".ql-label-here")?.remove();
    document.querySelectorAll(".ql-here-note").forEach((note) => note.remove());

    element.classList.add("is-here");
    const label = element.querySelector<SVGTextElement>(".ql-label");
    if (label) {
      const note = document.createElementNS("http://www.w3.org/2000/svg", "text");
      note.setAttribute("class", "ql-label ql-label-sub ql-label-here");
      note.setAttribute("x", label.getAttribute("x") ?? "0");
      // Under the label, unless the label is above the station: then above it, so it never sits on the track.
      const labelY = Number(label.getAttribute("y") ?? 0);
      // A building station already has "under construction" on the first line: take the next one.
      const lines = 1 + element.querySelectorAll(".ql-label-sub:not(.ql-label-here)").length;
      note.setAttribute("y", String(labelY < station.y ? labelY - 15 * lines : labelY + 15 * lines));
      const anchor = label.getAttribute("text-anchor");
      if (anchor) note.setAttribute("text-anchor", anchor);
      note.textContent = "you are here";
      element.appendChild(note);
    }
    document
      .querySelector(`.ql-list-line li[data-ql-id="${id}"] a, .ql-list-line li[data-ql-id="${id}"] .ql-building`)
      ?.insertAdjacentHTML("beforeend", '<em class="ql-here-note"> · you are here</em>');
    showArrival(element);
  }

  // The platform announcement: which station this is, in a line.
  function showArrival(element: SVGElement) {
    const arrival = document.querySelector<HTMLElement>("[data-ql-arrival]");
    if (!arrival) return;
    arrival.querySelector("[data-ql-arrival-name]")!.textContent = element.dataset.qlTitle ?? element.dataset.qlName ?? "";
    arrival.querySelector("[data-ql-arrival-note]")!.textContent = element.dataset.qlNote ?? "";
    arrival.hidden = false;
  }

  const cameFrom = stationFromReferrer();
  if (cameFrom) markHere(cameFrom);

  // The turtle leads, a small mushroom follows a few steps behind: two going visiting.
  // Slow on purpose. They walk the dotted path from Terms to the door, then the page opens.
  const mushroom = routeLayer?.querySelector<SVGGElement>("[data-ql-mushroom]");
  function crawl(path: Pt[], turtleEl: Element | null | undefined, mushroomEl: Element | null | undefined, litEl: Element, onArrive: () => void) {
    const cumulative = [0];
    for (let i = 1; i < path.length; i++) cumulative.push(cumulative[i - 1] + Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]));
    const length = cumulative[cumulative.length - 1];
    const duration = ((length + FOLLOW_GAP) / WALK_SPEED) * 1000;
    const startedAt = performance.now();

    function pointAt(distance: number) {
      const d = Math.min(length, Math.max(0, distance));
      let i = 1;
      while (i < cumulative.length - 1 && cumulative[i] < d) i++;
      const span = cumulative[i] - cumulative[i - 1] || 1;
      const f = Math.min(1, Math.max(0, (d - cumulative[i - 1]) / span));
      return {
        x: path[i - 1][0] + (path[i][0] - path[i - 1][0]) * f,
        y: path[i - 1][1] + (path[i][1] - path[i - 1][1]) * f,
        facing: path[i][0] >= path[i - 1][0] ? 1 : -1,
      };
    }

    function step(now: number) {
      if (stop.signal.aborted) return;
      const t = Math.min(1, (now - startedAt) / duration);
      const traveled = t * (length + FOLLOW_GAP);
      const lead = pointAt(traveled);
      const follow = pointAt(traveled - FOLLOW_GAP);
      const bob = (offset: number) => 6 + Math.abs(Math.sin(traveled / 9 + offset)) * 1;
      turtleEl?.setAttribute("transform", `translate(${lead.x.toFixed(1)},${(lead.y - bob(0)).toFixed(1)}) scale(${lead.facing * 1.5},1.5)`);
      mushroomEl?.setAttribute("transform", `translate(${follow.x.toFixed(1)},${(follow.y - bob(1.6) - 1).toFixed(1)}) scale(1.4,1.4)`);
      if (traveled > length * 0.55) litEl.classList.add("is-house-lit");
      if (t < 1) requestAnimationFrame(step);
      else timers.push(window.setTimeout(onArrive, 500));
    }
    requestAnimationFrame(step);
  }

  const spurTo = (id: string) => graphData?.spurs?.find((spur) => spur.id === id);

  // A small car on a dashed road: very slow, and it jolts. It slows at every bump, hops a little and tilts.
  function drive(path: Pt[], onArrive: () => void) {
    if (!car) return onArrive();
    const cumulative = [0];
    for (let i = 1; i < path.length; i++) cumulative.push(cumulative[i - 1] + Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]));
    const length = cumulative[cumulative.length - 1];
    const duration = (length / CAR_SPEED) * 1000;
    const startedAt = performance.now();

    function step(now: number) {
      if (stop.signal.aborted) return;
      const t = Math.min(1, (now - startedAt) / duration);
      const phase = 2 * Math.PI * BUMPS * t;
      const d = Math.min(1, Math.max(0, t + 0.022 * Math.sin(phase))) * length; // speed dips at each bump
      let i = 1;
      while (i < cumulative.length - 1 && cumulative[i] < d) i++;
      const span = cumulative[i] - cumulative[i - 1] || 1;
      const f = Math.min(1, Math.max(0, (d - cumulative[i - 1]) / span));
      const x = path[i - 1][0] + (path[i][0] - path[i - 1][0]) * f;
      const y = path[i - 1][1] + (path[i][1] - path[i - 1][1]) * f;
      const facing = path[i][0] >= path[i - 1][0] ? 1 : -1;
      const hop = Math.abs(Math.sin(phase / 2)) * 1.8;
      const tilt = Math.cos(phase) * 4;
      car!.setAttribute("transform", `translate(${x.toFixed(1)},${(y - 4 - hop).toFixed(1)}) rotate(${(tilt * facing).toFixed(1)}) scale(${facing * 1.3},1.3)`);
      if (t < 1) requestAnimationFrame(step);
      else timers.push(window.setTimeout(onArrive, 350));
    }
    requestAnimationFrame(step);
  }

  // The visitor stands at the end of a dashed road (they came from that page): before the train can take them
  // anywhere, the car drives back to the junction. `from` is where the rails start, `leave` runs the drive first.
  function railStart(): { from: Pt; leave: (next: () => void) => void } {
    const spur = graphData?.spurs?.find((item) => key(item.path[item.path.length - 1]) === key(origin));
    if (!spur || reduceMotion) return { from: origin, leave: (next) => next() };
    const joint = spur.path[0];
    return {
      from: joint,
      leave: (next) => {
        riding = true;
        say("Back to Research first. Mind the bumps.");
        drive([...spur.path].reverse(), () => {
          origin = joint;
          next();
        });
      },
    };
  }

  function resetRoute() {
    riding = false;
    car?.setAttribute("transform", "translate(-60,-60)");
    turtle?.setAttribute("transform", "translate(-60,-60)");
    mushroom?.setAttribute("transform", "translate(-60,-60)");
    root!.classList.remove("is-house-lit");
    hint?.classList.remove("is-house-lit");
    hint?.querySelectorAll("[data-ql-turtle], [data-ql-mushroom]").forEach((walker) => walker.setAttribute("transform", "translate(-60,-60)"));
    routeTrail?.setAttribute("points", "");
    train?.setAttribute("cx", "-40");
    train?.setAttribute("cy", "-40");
    homeStation?.classList.remove("is-transfer");
    svg!.querySelectorAll(".is-arrived").forEach((el) => el.classList.remove("is-arrived"));
  }

  function ride(route: Pt[], destination: Element, onArrive: () => void) {
    riding = true;
    const cumulative = [0];
    for (let i = 1; i < route.length; i++) cumulative.push(cumulative[i - 1] + Math.hypot(route[i][0] - route[i - 1][0], route[i][1] - route[i - 1][1]));
    const length = cumulative[cumulative.length - 1];

    // The stop at Home, if the journey passes through it.
    const homeKey = graphData ? key([graphData.home.x, graphData.home.y]) : "";
    const homeIndex = route.findIndex((p, i) => i > 0 && i < route.length - 1 && key(p) === homeKey);
    const homeAt = homeIndex > 0 ? cumulative[homeIndex] : -1;
    const total = length + (homeAt >= 0 ? DWELL : 0);
    const duration = Math.min(4200, Math.max(1200, (total / SPEED) * 1000));

    function positionAt(distance: number): { at: Pt; upTo: number } {
      let i = 1;
      while (i < cumulative.length - 1 && cumulative[i] < distance) i++;
      const span = cumulative[i] - cumulative[i - 1] || 1;
      const f = Math.min(1, Math.max(0, (distance - cumulative[i - 1]) / span));
      return { at: [route[i - 1][0] + (route[i][0] - route[i - 1][0]) * f, route[i - 1][1] + (route[i][1] - route[i - 1][1]) * f], upTo: i - 1 };
    }

    const startedAt = performance.now();
    function tick(now: number) {
      if (stop.signal.aborted) return;
      const t = Math.min(1, (now - startedAt) / duration);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      let traveled = eased * total;
      let paused = false;
      if (homeAt >= 0) {
        if (traveled > homeAt + DWELL) traveled -= DWELL;
        else if (traveled > homeAt) {
          traveled = homeAt;
          paused = true;
        }
      }
      const { at, upTo } = positionAt(traveled);
      train?.setAttribute("cx", at[0].toFixed(1));
      train?.setAttribute("cy", at[1].toFixed(1));
      const shown = route.slice(0, upTo + 1).concat([at]);
      routeTrail?.setAttribute("points", shown.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" "));
      homeStation?.classList.toggle("is-transfer", paused);

      if (t < 1) {
        requestAnimationFrame(tick);
      } else {
        destination.classList.add("is-arrived");
        timers.push(window.setTimeout(onArrive, 260));
      }
    }
    requestAnimationFrame(tick);
  }

  if (graph && graphData && routeLayer) {
    root.querySelectorAll<SVGAElement>("a.ql-station[href]").forEach((station) => {
      station.addEventListener(
        "click",
        (event) => {
          if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          const target: Pt = [Number(station.dataset.qlX), Number(station.dataset.qlY)];

          // The Q-Line station is this page: a ride there ends with its own announcement, not a new page.
          if (station.dataset.qlId === "q-line") {
            event.preventDefault();
            if (riding) return;
            const toTop = () => window.scrollY > 80 && window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
            const start = railStart();
            const trip = reduceMotion || station.classList.contains("is-here") ? null : shortestRoute(graph, start.from, target);
            if (!trip || trip.length < 2) {
              markHere("q-line");
              toTop();
              return;
            }
            start.leave(() =>
              ride(trip, station, () => {
                markHere("q-line");
                toTop();
                timers.push(window.setTimeout(resetRoute, 900));
              }),
            );
            return;
          }

          if (reduceMotion) return;

          // A station at the end of a dashed road: the train goes to the junction, a small car drives the rest.
          const spur = spurTo(station.dataset.qlId ?? "");
          if (spur) {
            const joint = spur.path[0];
            if (key(origin) === key(target)) return; // already here: a plain link
            const rail = key(origin) === key(joint) ? [joint] : shortestRoute(graph, origin, joint);
            if (!rail) return;
            event.preventDefault();
            if (riding) return;
            riding = true;
            const jointEl = svg.querySelector(`a.ql-station[data-ql-x="${joint[0]}"][data-ql-y="${joint[1]}"]`) ?? svg;
            const open = () => window.location.assign(station.getAttribute("href") ?? "/");
            const go = () => {
              say("Research, then a bumpy little drive.");
              drive(spur.path, () => {
                station.classList.add("is-arrived");
                timers.push(window.setTimeout(open, 450));
              });
            };
            if (rail.length < 2) go();
            else ride(rail, jointEl, () => timers.push(window.setTimeout(go, 300)));
            return;
          }

          const start = railStart();
          const route = shortestRoute(graph, start.from, target);
          if (!route || route.length < 2) return;
          event.preventDefault();
          if (riding) return;
          start.leave(() => ride(route, station, () => window.location.assign(station.getAttribute("href") ?? "/")));
        },
        on,
      );
    });
    // Coming back with the browser's back button must not show a stopped train.
    window.addEventListener("pageshow", (event) => event.persisted && resetRoute(), on);
  }

  // --- The hidden station -------------------------------------------------
  // There is no link in the markup. The address is used only on a deliberate action.
  const house = root.querySelector<SVGElement>("[data-ql-house]");
  if (house) {
    const light = () => {
      root.classList.add("is-house-lit");
      say("The door is ajar. Nobody knocked, nobody needs to.");
    };
    const dim = () => {
      if (riding) return;
      root.classList.remove("is-house-lit");
      say(defaultCaption);
    };
    // The train goes to Terms, then the turtle walks the dotted path to the door.
    const enter = () => {
      if (riding) return;
      const open = () => window.location.assign(hiddenStation.href);
      const dotted = svg.querySelector<SVGPolylineElement>(".ql-dotted")?.getAttribute("points") ?? "";
      const approach = dotted.split(" ").map((pair) => pair.split(",").map(Number) as Pt).filter((p) => p.length === 2 && !p.some(Number.isNaN));
      const start = railStart();
      const route = graph ? shortestRoute(graph, start.from, hiddenStation.from) : null;
      if (reduceMotion || !route || route.length < 2 || approach.length < 2 || !turtle) return open();
      const terms = svg.querySelector(`a.ql-station[data-ql-x="${hiddenStation.from[0]}"][data-ql-y="${hiddenStation.from[1]}"]`) ?? svg;
      start.leave(() => {
        say("Terms, then a short walk.");
        ride(route, terms, () => crawl(approach, turtle, mushroom, root, open));
      });
    };
    house.addEventListener("pointerenter", light, on);
    house.addEventListener("focus", light, on);
    house.addEventListener("pointerleave", dim, on);
    house.addEventListener("blur", dim, on);
    house.addEventListener("click", enter, on);
    house.addEventListener(
      "keydown",
      (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          enter();
        }
      },
      on,
    );
  }

  // --- The hint on phones ---------------------------------------------------
  // The map is not shown on a phone, but the dotted path leaves the end of the list into fog.
  // Tapping the faint house sends the turtle and the mushroom along it, then opens the door.
  const hintHouse = hint?.querySelector<SVGElement>("[data-ql-hint-house]");
  if (hint && hintHouse) {
    const enterFromHint = () => {
      if (riding) return;
      const open = () => window.location.assign(hiddenStation.href);
      const walkers = [hint.querySelector("[data-ql-turtle]"), hint.querySelector("[data-ql-mushroom]")];
      const dotted = hint.querySelector(".ql-dotted")?.getAttribute("points") ?? "";
      const full = dotted.split(" ").map((pair) => pair.split(",").map(Number) as Pt).filter((p) => p.length === 2 && !p.some(Number.isNaN));
      if (reduceMotion || full.length < 3 || !walkers[0] || !walkers[1]) return open();
      // They step onto the dotted path partway down, so the walk stays short.
      const path: Pt[] = [[full[1][0], 50], ...full.slice(1)];
      riding = true;
      crawl(path, walkers[0], walkers[1], hint, open);
    };
    hintHouse.addEventListener("click", enterFromHint, on);
    hintHouse.addEventListener(
      "keydown",
      (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          enterFromHint();
        }
      },
      on,
    );
  }

  cleanup = () => {
    stop.abort();
    boardObserver?.disconnect();
    timers.forEach((id) => window.clearTimeout(id));
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    points = [];
    last = null;
    resetRoute();
  };
}
