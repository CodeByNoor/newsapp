import React from 'react';

const NewsItem=(props)=> {

    const {
      title,
      description,
      imageUrl,
      newsUrl,
      author,
      date,
      source,
      mode
    } = props;

    const isDark = mode === "dark";

    return (
      <div style={{ color: isDark ? "white" : "#042743" }}>
        <div  
        className="card text-center"
          style={{
            marginTop: "2rem",
            backgroundColor: isDark ? "#0a63a7" : "white",
            color: isDark ? "white" : "#042743"
          }}
        >
          {/* Badge */}
          <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                position: "absolute",
                right: 0
              }}
            >
          <span
            className=" badge rounded-pill bg-danger"
            style={{ left: '90%', zIndex: '1' }}
          >
            {source}
          </span>
          </div>

          {/* Image */}
          <img
            src={
              !imageUrl
                ? "https://images-na.ssl-images-amazon.com/images/I/31bcm2e2YWL.jpg"
                : imageUrl
            }
            className="card-img-top"
            style={{ height: '170px', objectFit: 'cover' }}
            alt="news"
          />

          {/* Card Body */}
          <div className="card-body">
            <h5 className="card-title">{title}...</h5>
            <p className="card-text">{description}...</p>

            {/* Author & Date */}
            <p className="card-text">
              <small
                className="text-muted"
                style={{ color: isDark ? "#0a63a7" : "white" }}
              >
                By {!author ? "Unknown" : author} on{" "}
                {new Date(date).toGMTString()}
              </small>
            </p>

            {/* Read More Button */}
            <a
              href={newsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-sm btn-warning"
              style={{
                backgroundColor: isDark ? "#0a63a7" : "white",
                color: isDark ? "white" : "#042743",
                // boxShadow: 'rgba(0, 0, 0, 0.35) 0px 5px 15px'
              }}
            >
              Read more
            </a>
          </div>
        </div>
      </div>
    );
  }


export default NewsItem;
