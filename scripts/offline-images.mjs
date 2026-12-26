// Rebuild the optional still-image list when adding or removing tool images.
import {readdirSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
const files = readdirSync('media',{recursive:true,withFileTypes:true})
  .filter(f => f.isFile() && /\.(?:webp|jpe?g|png|svg|gif)$/i.test(f.name))
  .map(f => '/' + join(f.parentPath,f.name).replaceAll('\\','/')).sort();
writeFileSync('offline-images.json', JSON.stringify(files,null,2)+'\n');
