export function RouteDiagramSvg() {
  return (
    <div className="my-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
      <svg
        viewBox="0 0 460 190"
        className="mx-auto w-full max-w-md"
        role="img"
        aria-label="Diagram rute jalan dari Kota A ke Kota C melalui Kota K atau Kota L"
      >
        <defs>
          <marker
            id="route-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e54e0" />
          </marker>
        </defs>

        {/* A -> K (2 routes) */}
        <path
          d="M 74 82 Q 145 28 210 38"
          fill="none"
          stroke="#1e54e0"
          strokeWidth="2"
          markerEnd="url(#route-arrow)"
        />
        <line
          x1="78"
          y1="88"
          x2="208"
          y2="46"
          stroke="#1e54e0"
          strokeWidth="2"
          markerEnd="url(#route-arrow)"
        />

        {/* K -> C (2 routes) */}
        <path
          d="M 254 38 Q 318 28 386 82"
          fill="none"
          stroke="#1e54e0"
          strokeWidth="2"
          markerEnd="url(#route-arrow)"
        />
        <line
          x1="256"
          y1="46"
          x2="382"
          y2="88"
          stroke="#1e54e0"
          strokeWidth="2"
          markerEnd="url(#route-arrow)"
        />

        {/* A -> L (1 route) */}
        <line
          x1="78"
          y1="104"
          x2="208"
          y2="144"
          stroke="#1e54e0"
          strokeWidth="2"
          markerEnd="url(#route-arrow)"
        />

        {/* L -> C (3 routes) */}
        <path
          d="M 252 138 Q 312 104 382 96"
          fill="none"
          stroke="#1e54e0"
          strokeWidth="2"
          markerEnd="url(#route-arrow)"
        />
        <line
          x1="256"
          y1="145"
          x2="383"
          y2="105"
          stroke="#1e54e0"
          strokeWidth="2"
          markerEnd="url(#route-arrow)"
        />
        <path
          d="M 254 154 Q 332 174 390 112"
          fill="none"
          stroke="#1e54e0"
          strokeWidth="2"
          markerEnd="url(#route-arrow)"
        />

        {/* Nodes */}
        <g>
          <ellipse cx="52" cy="95" rx="28" ry="20" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
          <text x="52" y="100" textAnchor="middle" className="fill-slate-900 text-sm font-semibold">
            A
          </text>
        </g>

        <g>
          <ellipse cx="232" cy="40" rx="26" ry="18" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
          <text x="232" y="45" textAnchor="middle" className="fill-slate-900 text-sm font-semibold">
            K
          </text>
        </g>

        <g>
          <ellipse cx="232" cy="150" rx="26" ry="18" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
          <text x="232" y="155" textAnchor="middle" className="fill-slate-900 text-sm font-semibold">
            L
          </text>
        </g>

        <g>
          <ellipse cx="408" cy="95" rx="28" ry="20" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
          <text x="408" y="100" textAnchor="middle" className="fill-slate-900 text-sm font-semibold">
            C
          </text>
        </g>
      </svg>
      <p className="mt-2 text-center text-xs text-slate-600">
        A → K (2 rute), K → C (2 rute), A → L (1 rute), L → C (3 rute)
      </p>
    </div>
  );
}
