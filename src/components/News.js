import React, { useState, useEffect } from 'react';
import InfiniteScroll from "react-infinite-scroll-component";
import NewsItem from './NewsItem';
import Spinner from './Spinner';
import PropTypes from 'prop-types';

const News = (props) => {

  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  const capitalizeFirstLetter = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  };

  const updateNews = async (pageNo) => {
    props.setProgress(10);
    const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=1d453ddab4b04eb88ad7942784010a9b&page=${pageNo}&pageSize=${props.pageSize}`;
    props.setProgress(30);
    setLoading(true);
    const data = await fetch(url);
    props.setProgress(50);
    const parsedData = await data.json();
    props.setProgress(70);
    setArticles(parsedData.articles || []);
    setTotalResults(parsedData.totalResults || 0);
    setLoading(false);
    setPage(pageNo);
    props.setProgress(100);
  };

  useEffect(() => {
    document.title = `${capitalizeFirstLetter(props.category)} - NewsLion`;
    updateNews(1);
    // eslint-disable-next-line
  }, [props.category]);

  const fetchMoreData = async () => {
    const nextPage = page + 1;
    const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=1d453ddab4b04eb88ad7942784010a9b&page=${nextPage}&pageSize=${props.pageSize}`;
    const data = await fetch(url);
    const parsedData = await data.json();
    setArticles(prevArticles => prevArticles.concat(parsedData.articles || []));
    setTotalResults(parsedData.totalResults || totalResults);
    setPage(nextPage);
  };

  const uniqueArticles = Array.from(
    new Map(articles.map((item) => [item.title, item])).values()
  );

  return (
    <div className="container my-3">
      <h2 className='text-center'>
        NewsLion - Top {capitalizeFirstLetter(props.category)} headlines
      </h2>

      {loading && <Spinner />}

      <InfiniteScroll
        dataLength={uniqueArticles.length}
        next={fetchMoreData}
        hasMore={uniqueArticles.length !== totalResults}
        loader={<Spinner />}
      >
        <div className="container">
          <div className="row my-3">
            {uniqueArticles.map((element) => (
              <div className="col-md-4" key={element.url}>
                <NewsItem
                  title={element.title?.slice(0, 45) || 'No Title'}
                  description={element.description?.slice(0, 88) || 'No description'}
                  imageUrl={element.urlToImage || 'https://via.placeholder.com/150x100?text=No+Image'}
                  newsUrl={element.url}
                  author={element.author}
                  date={element.publishedAt}
                  source={element.source.name}
                  mode={props.mode}
                  style={{
                    backgroundColor: props.mode === "dark" ? "#0a63a7" : "white",
                    color: props.mode === "dark" ? "white" : "#042743",
                    caretColor: props.mode === "dark" ? "white" : "#042743"
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </InfiniteScroll>
    </div>
  );
};

News.defaultProps = {
  country: 'pk',
  pageSize: 8,
  category: 'general',
};

News.propTypes = {
  country: PropTypes.string,
  pageSize: PropTypes.number,
  category: PropTypes.string,
};

export default News;
