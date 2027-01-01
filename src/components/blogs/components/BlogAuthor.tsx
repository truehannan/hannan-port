import React from 'react';
import { site } from '../../../manifest';
import './BlogComponents.css';

interface BlogAuthorProps {
  name?: string;
  avatar?: string;
  children: React.ReactNode;
}

export const BlogAuthor: React.FC<BlogAuthorProps> = ({
  name = site.name,
  avatar = site.avatar,
  children,
}) => {
  return (
    <div className="blog-author">
      <img src={avatar} alt={name} className="blog-author-avatar" />
      <div className="blog-author-content">
        <div className="blog-author-name">{name}</div>
        <div className="blog-author-label">Author's Reply</div>
        <p className="blog-author-text">{children}</p>
      </div>
    </div>
  );
};
