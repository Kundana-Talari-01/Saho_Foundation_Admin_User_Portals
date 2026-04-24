import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const isStudentAuthApi = req.url === '/api/student-auth'
    || req.url.startsWith('/api/student-auth/');
  const isStudentPortalApi = req.url === '/api/student'
    || req.url.startsWith('/api/student/');

  const isAdminApiRequest = req.url.startsWith('/api/')
    && !isStudentAuthApi
    && !isStudentPortalApi;

  if (!isAdminApiRequest) {
    return next(req);
  }

  const token = localStorage.getItem('auth_token');
  if (token) {
    const cloned = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    });
    return next(cloned);
  }
  return next(req);
};
