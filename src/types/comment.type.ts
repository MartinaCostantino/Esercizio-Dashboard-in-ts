import { BaseEntity } from './base.type';

export interface Comment extends BaseEntity {
  postId: string;
  userId: string;
  body: string;
}