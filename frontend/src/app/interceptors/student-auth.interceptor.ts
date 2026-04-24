import { HttpInterceptorFn } from '@angular/common/http';

export const studentAuthInterceptor: HttpInterceptorFn = (req, next) => {
  const isStudentProtectedRequest = req.url.startsWith('/api/student/')
    && !req.url.startsWith('/api/student-auth');

  if (!isStudentProtectedRequest) {
    return next(req);
  }

  const token = localStorage.getItem('student_token');
  if (token) {
    const cloned = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    });
    return next(cloned);
  }
  return next(req);
};
