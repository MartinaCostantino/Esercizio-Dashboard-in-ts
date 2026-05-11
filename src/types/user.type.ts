import { BaseEntity } from './base.type';

export interface User extends BaseEntity {
  username: string;
  email: string;
  roleId: string;
  password?: string;
}