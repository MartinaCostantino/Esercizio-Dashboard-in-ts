import { BaseEntity } from './base.type';

export interface Post extends BaseEntity {
  title: string;
  content: string;
  authorId: string;
  createdAt: string;
}