import "./cutImageCard.css";

function CutImageCard({ images }) {
  if (!images) return null;

  return (
    <div id="cut-wrapper" className="cut-grid">
      <div>
        <span className="category-tag body">Body</span>
        <img src={images.body} alt="body" />
      </div>
      <div>
        <span className="category-tag food">Food</span>
        <img src={images.food} alt="food" />
      </div>
      <div>
        <span className="category-tag mind">Mind</span>
        <img src={images.mind} alt="mind" />
      </div>
      <div>
        <span className="category-tag life">Life</span>
        <img src={images.life} alt="life" />
      </div>
    </div>
  );
}

export default CutImageCard;
