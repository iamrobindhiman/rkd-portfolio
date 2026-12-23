import type { CSSProperties } from "react";
import { articleArt } from "@/lib/articleArt";
import { Poly } from "./paper";

/** The folded-paper object that stands for an article, in its header. */
export default function ArticleObject({ slug }: { slug: string }) {
  const { shapes, move } = articleArt(slug);
  const draw = (from: number, to: number) => shapes.slice(from, to).map(([fill, ...pts], i) => <Poly key={from + i} fill={fill} pts={pts} />);
  const [px, py] = move?.at ?? [50, 50];
  return (
    <div className="article-art" data-play aria-hidden="true">
      <div data-tilt>
        <svg className="obj art-obj" viewBox="0 0 100 100" focusable="false">
          <g className="whole">
            {move ? (
              <>
                {draw(0, move.from)}
                <g className={`move-${move.kind}`} style={{ transformOrigin: `${px}px ${py}px`, "--go": `${move.by ?? 0}px` } as CSSProperties}>{draw(move.from, move.to + 1)}</g>
                {draw(move.to + 1, shapes.length)}
              </>
            ) : draw(0, shapes.length)}
          </g>
        </svg>
      </div>
    </div>
  );
}
