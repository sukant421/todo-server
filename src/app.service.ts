import { Injectable } from '@nestjs/common';
import * as todo from './todo.json';


@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  getTodo(): any{
    return (todo.todoItems);
  }
}
