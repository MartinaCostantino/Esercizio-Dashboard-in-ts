export type Section = 'posts' | 'comments' | 'users' | 'roles';

export interface BaseEntity {
  id: string;
  isActive: boolean;
}

export type Entity = Post | Comment | User | Role;

import { Post } from './post.type';
import { Comment } from './comment.type';
import { User } from './user.type';
import { Role } from './role.type';