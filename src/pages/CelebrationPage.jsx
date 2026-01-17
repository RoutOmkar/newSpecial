import "./CelebrationPage.css";

import img1 from "../assets/couple1.jpeg";
import img2 from "../assets/couple2.jpeg";
import img3 from "../assets/couple3.jpeg";
import img4 from "../assets/couple4.jpeg";

const images = [img1, img2, img3, img4];

export default function CelebrationPage() {
  return (
    <div className="celebration-page">
      <h1 className="title">✨ Celebration Time ✨</h1>

      <div className="carousel-3d">
        {images.map((img, index) => (
          <div
            key={index}
            className="carousel-item"
            style={{ "--i": index }}
          >
            <img src={img} alt="couple" />
          </div>
        ))}
      </div>
    </div>
  );
}
