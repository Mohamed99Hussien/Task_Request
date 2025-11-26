import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { RequestModule } from './app/modules/request.module';


platformBrowserDynamic().bootstrapModule(RequestModule)
  .catch(err => console.error(err));
