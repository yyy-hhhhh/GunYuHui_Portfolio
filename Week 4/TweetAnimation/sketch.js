/* DN1010 Experimental Interaction, Ashley Hi 2026
 * Week 4 - Generative Drawing
 * p5 Tweets Example
 */

// run one tweet at a time by uncommenting it
// comment it again before running the next one

// Fredrik Oloffson's Tweets

// --0010
i=0,k=450;function setup(){createCanvas(900,900);textSize(300)}function draw(){translate(k,k);fill(i%3*k/5,50,200);rotate(i+=+.3);text(":P",99,0)}