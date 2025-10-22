// pages/articles/[id].js
import React from 'react';

const ArticlePage = ({ article }) => {
  if (!article) return <p>Article not found</p>;

  return (
    <div style={{ padding: '2rem' }}>
      <h1>{article.title}</h1>
      <p>{article.body}</p>
    </div>
  );
};

// SSR: Fetch article data at request time
export async function getServerSideProps(context) {
  const { id } = context.params;

  try {
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
    const article = await res.json();

    return { props: { article } };
  } catch (error) {
    return { props: { article: null } };
  }
}

export default ArticlePage;
