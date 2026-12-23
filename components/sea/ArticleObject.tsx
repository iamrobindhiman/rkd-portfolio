import { Poly } from "./paper";
import { articleArt } from "./articleObjects";

/** The folded-paper object that stands for an article, in its header. */
export default function ArticleObject({ slug, tags }: { slug: string; tags: string[] }) {
  const { shapes, part } = articleArt(slug, tags);
  const draw = (from: number, to: number) => shapes.slice(from, to).map(([fill, ...pts], i) => <Poly key={from + i} fill={fill} pts={pts} />);
  return (
    <div className="article-art" data-play aria-hidden="true">
      <div data-tilt>
        <svg className="obj art-obj" viewBox="0 0 100 100" focusable="false">
          <g className="whole">
            {part ? <>{draw(0, part[1])}<g className={part[0]}>{draw(part[1], part[2] + 1)}</g>{draw(part[2] + 1, shapes.length)}</> : draw(0, shapes.length)}
          </g>
        </svg>
      </div>
    </div>
  );
}
