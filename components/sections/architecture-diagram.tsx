import type { ArchitectureEdge, ArchitectureNode } from "@/data/case-studies";

const NODE_WIDTH = 210;
const NODE_HEIGHT = 84;
const COL_X: Record<0 | 1 | 2, number> = {
  0: 20,
  1: 275,
  2: 530,
};
const ROW_Y: Record<0 | 1, number> = {
  0: 24,
  1: 156,
};

function getAnchor(node: ArchitectureNode, target: ArchitectureNode) {
  const x = COL_X[node.col];
  const y = ROW_Y[node.row];
  const tx = COL_X[target.col];
  const ty = ROW_Y[target.row];

  if (node.row === target.row) {
    if (tx > x) {
      return {
        start: { x: x + NODE_WIDTH, y: y + NODE_HEIGHT / 2 },
        end: { x: tx, y: ty + NODE_HEIGHT / 2 },
      };
    }
    return {
      start: { x, y: y + NODE_HEIGHT / 2 },
      end: { x: tx + NODE_WIDTH, y: ty + NODE_HEIGHT / 2 },
    };
  }

  if (node.col === target.col) {
    if (ty > y) {
      return {
        start: { x: x + NODE_WIDTH / 2, y: y + NODE_HEIGHT },
        end: { x: tx + NODE_WIDTH / 2, y: ty },
      };
    }
    return {
      start: { x: x + NODE_WIDTH / 2, y },
      end: { x: tx + NODE_WIDTH / 2, y: ty + NODE_HEIGHT },
    };
  }

  return {
    start: { x: x + NODE_WIDTH, y: y + NODE_HEIGHT / 2 },
    end: { x: tx + NODE_WIDTH / 2, y: ty > y ? ty : ty + NODE_HEIGHT },
  };
}

export function ArchitectureDiagram({
  title,
  caption,
  nodes,
  edges,
}: {
  title: string;
  caption: string;
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
}) {
  const nodeMap = new Map(nodes.map((node) => [node.id, node]));

  return (
    <figure className="rounded-[4px] border border-border bg-surface p-4 md:p-6">
      <svg
        viewBox="0 0 760 264"
        role="img"
        aria-label={`${title} architecture diagram`}
        className="h-auto w-full"
      >
        <defs>
          <marker
            id="arch-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--muted-foreground)" />
          </marker>
        </defs>

        {edges.map((edge) => {
          const from = nodeMap.get(edge.from);
          const to = nodeMap.get(edge.to);
          if (!from || !to) return null;

          const { start, end } = getAnchor(from, to);
          const midX = (start.x + end.x) / 2;
          const midY = (start.y + end.y) / 2;

          const d =
            from.row !== to.row && from.col !== to.col
              ? `M ${start.x} ${start.y} L ${end.x} ${start.y} L ${end.x} ${end.y}`
              : `M ${start.x} ${start.y} L ${end.x} ${end.y}`;

          return (
            <g key={`${edge.from}-${edge.to}`}>
              <path
                d={d}
                fill="none"
                stroke="var(--muted-foreground)"
                strokeWidth={1.5}
                markerEnd="url(#arch-arrow)"
              />
              {edge.label ? (
                <text
                  x={from.row !== to.row && from.col !== to.col ? end.x - 6 : midX}
                  y={from.row !== to.row && from.col !== to.col ? start.y - 8 : midY - 8}
                  textAnchor={
                    from.row !== to.row && from.col !== to.col ? "end" : "middle"
                  }
                  fill="var(--muted-foreground)"
                  fontSize="14"
                  fontFamily="var(--font-mono)"
                >
                  {edge.label}
                </text>
              ) : null}
            </g>
          );
        })}

        {nodes.map((node) => {
          const x = COL_X[node.col];
          const y = ROW_Y[node.row];
          const isAccent = Boolean(node.accent);

          return (
            <g key={node.id}>
              <rect
                x={x}
                y={y}
                width={NODE_WIDTH}
                height={NODE_HEIGHT}
                rx={4}
                fill={isAccent ? "var(--primary)" : "var(--background)"}
                stroke={isAccent ? "var(--primary)" : "var(--border)"}
                strokeWidth={1}
              />
              <text
                x={x + 16}
                y={y + 34}
                fill={isAccent ? "var(--primary-foreground)" : "var(--foreground)"}
                fontSize="15"
                fontWeight="600"
                fontFamily="var(--font-heading)"
              >
                {node.label}
              </text>
              <text
                x={x + 16}
                y={y + 58}
                fill={
                  isAccent
                    ? "var(--primary-foreground)"
                    : "var(--muted-foreground)"
                }
                fontSize="14"
                fontFamily="var(--font-mono)"
              >
                {node.sublabel}
              </text>
            </g>
          );
        })}
      </svg>

      <figcaption className="type-small mt-4 border-t border-border pt-4 text-muted-foreground">
        {caption}
      </figcaption>
    </figure>
  );
}
