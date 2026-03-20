import http from 'k6/http';
import { check, sleep } from 'k6';

export let options = {
  vus: 10,
  duration: '20s',
};

export default function () {
    const res = http.get('https://formatjsononline.com/api/users/');
    check(res, {
        'is status 200': (r) => r.status === 200,
        'is response time < 2s': (r) => r.timings.duration < 2000,
    });
    sleep(1);
}