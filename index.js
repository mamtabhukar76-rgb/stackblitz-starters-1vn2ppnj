
   async function printSecretMessage(googleDocUrl) {
       try {
                       let exportUrl = googleDocUrl;
                               if (googleDocUrl.includes('/pub')) {
                                           exportUrl = googleDocUrl.split('?')[0] + '?output=txt';
                                                   } else {
                                                               exportUrl = googleDocUrl.replace(/\/edit(\?.*)?$/, '/export?format=txt');
                                                                       }

                                                                               // Use standard network fetch
                                                                                       const response = await fetch(exportUrl);
                                                                                               let dataText = await response.text();

                                                                                                       
                                                                                                               dataText = dataText.replace(/<[^>]*>/g, ' ');
                                                                                                                       dataText = dataText.replace(/&nbsp;/gi, ' ').replace(/&lt;/gi, '<').replace(/&gt;/gi, '>');

                                                                                                                               const regex = /(\S+)\s+(\d+)\s+(\d+)/g;
                                                                                                                                       const items = [];
                                                                                                                                               let maxX = 0;
                                                                                                                                                       let maxY = 0;
                                                                                                                                                               let match;

                                                                                                                                                                       
                                                                                                                                                                               while ((match = regex.exec(dataText)) !== null) {
                                                                                                                                                                                           const char = match[1];
                                                                                                                                                                                                       const x = parseInt(match[2], 10);
                                                                                                                                                                                                                   const y = parseInt(match[3], 10);

                                                                                                                                                                                                                               if (!isNaN(x) && !isNaN(y)) {
                                                                                                                                                                                                                                               items.push({ char, x, y });
                                                                                                                                                                                                                                                               if (x > maxX) maxX = x;
                                                                                                                                                                                                                                                                               if (y > maxY) maxY = y;
                                                                                                                                                                                                                                                                                           }
                                                                                                                                                                                                                                                                                                   }

                                                                                                                                                                                                                                                                                                        
                                                                                                                                                                                                                                                                                                                   const grid = Array.from({ length: maxY + 1 }, () => Array(maxX + 1).fill(' '));

                                                                                                                                                                                                                                                                                                                           // Insert characters into coordinates
                                                                                                                                                                                                                                                                                                                                   for (let item of items) {
                                                                                                                                                                                                                                                                                                                                               grid[item.y][item.x] = item.char;
                                                                                                                                                                                                                                                                                                                                                       }

                                                                                                                                                                                                                                                                                                                                                               // Print rows from top (maxY) sequentially down to bottom (0)
                                                                                                                                                                                                                                                                                                                                                                       for (let y = maxY; y >= 0; y--) {
                                                                                                                                                                                                                                                                                                                                                                                   console.log(grid[y].join(''));
                                                                                                                                                                                                                                                                                                                                                                                           }

                                                                                                                                                                                                                                                                                                                                                                                               } catch (error) {
                                                                                                                                                                                                                                                                                                                                                                                                       console.error("Error running the decoder function:", error);
                                                                                                                                                                                                                                                                                                                                                                                                           }
                                                                                                                                                                                                                                                                                                                                                                                                           }

 




