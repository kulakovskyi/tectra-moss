import { Observable } from 'rxjs';
import { Dashboard } from '../dto/dashboard.dto';

export abstract class DashboardApiService {
  abstract getDashboard(): Observable<Dashboard>;
}
