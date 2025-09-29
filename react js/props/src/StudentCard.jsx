import styles from './StudentCard.module.css';
function StudentCard({img, title, desc, btnText}) {
  return (
    <>
        <div className= {`card ${styles.myCard}`} style={{ width: "18rem" }}>
          <img
            src= {img}
            className="card-img-top"
            alt="..."
          />
          <div className="card-body">
            <h5 className={`card-title ${styles.myTitle}`}>{title}</h5>
            <p className="card-text">
              {desc}
            </p>
            <a href="#" className="btn btn-primary">
              {btnText}
            </a>
          </div>
        </div>
    </>
  );
}
export default StudentCard;
