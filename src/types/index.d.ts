import { Request } from 'express';

type RequestType = Request & {
  // Define any relevant properties for the request object here
};

type ResponseType = {
  status: (code: number) => ResponseType;
  json: (data: any) => void;
};