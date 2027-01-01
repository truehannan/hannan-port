import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Footer from '../../components/footer/Footer';
import PageNotFound from '../notFound/PageNotFound';
import { findBlogPost } from '../../manifest';
import { internalBlogPosts } from './registry';

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const post = slug ? findBlogPost(slug) : undefined;
  const PostComponent = slug ? internalBlogPosts[slug] : undefined;

  if (!post || !PostComponent) {
    return <PageNotFound />;
  }

  return (
    <div>
      <PostComponent />
      <Footer />
    </div>
  );
}
