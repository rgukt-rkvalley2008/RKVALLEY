import { fetchTenders } from './src/lib/db/tenders';
fetchTenders().then(console.log).catch(console.error);
