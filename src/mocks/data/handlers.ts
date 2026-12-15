import { http, HttpResponse } from 'msw/http'
import { userJSON } from './user';
import { getFromJsonToUser } from '../../utils/utils';
import { ReqRoutes } from '../../const/const';

const handlers = [
    http.get(ReqRoutes.USER, () => {
        return HttpResponse.json(getFromJsonToUser(userJSON));
    }),
];


export  { handlers } ;