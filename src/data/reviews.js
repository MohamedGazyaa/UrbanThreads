const reviews = [
  // Product 1 - Classic White Oxford Shirt
  { id: 1, productId: 1, author: 'James T.', rating: 5, text: 'Absolutely love this shirt. The fabric is crisp and the fit is perfect. Great for both office and casual wear.' },
  { id: 2, productId: 1, author: 'Sophia R.', rating: 4, text: 'Nice quality cotton, washes well without shrinking. Only minor gripe is the collar could be a bit stiffer.' },
  { id: 3, productId: 1, author: 'Ethan M.', rating: 3, text: 'Decent shirt but runs slightly large. Sizing down worked well for me. Color is a true white.' },

  // Product 2 - Slim Fit Chino Pants
  { id: 4, productId: 2, author: 'Olivia K.', rating: 5, text: 'Best chinos I have owned. The stretch fabric makes them so comfortable for long days at work.' },
  { id: 5, productId: 2, author: 'Liam B.', rating: 4, text: 'Great fit and clean look. The color stayed true after several washes. Would buy again in another color.' },
  { id: 6, productId: 2, author: 'Noah C.', rating: 2, text: 'The waistband started fraying after a month. Disappointed with the durability for the price.' },

  // Product 3 - Urban Zip-Up Hoodie
  { id: 7, productId: 3, author: 'Ava P.', rating: 5, text: 'Super cozy and the fleece lining is incredibly soft. Fits true to size. My go-to winter hoodie.' },
  { id: 8, productId: 3, author: 'Mason G.', rating: 4, text: 'Solid hoodie, great weight for cooler weather. The zip is smooth and looks well-made.' },
  { id: 9, productId: 3, author: 'Isla W.', rating: 3, text: 'Comfortable but the color faded slightly after the first wash. Wash in cold water to be safe.' },

  // Product 4 - Leather Biker Jacket
  { id: 10, productId: 4, author: 'Logan H.', rating: 5, text: 'Exceptional quality. The leather is thick and supple. This jacket will last for years — worth every penny.' },
  { id: 11, productId: 4, author: 'Emma D.', rating: 5, text: 'Stunning jacket. Gets so many compliments. The asymmetric zip gives it that perfect edge.' },
  { id: 12, productId: 4, author: 'Oliver S.', rating: 4, text: 'Great jacket but needs a break-in period. After a few wears it molds to your body perfectly.' },
  { id: 13, productId: 4, author: 'Chloe F.', rating: 2, text: 'Disappointed — the lining started peeling within two months. Expected more for the price point.' },

  // Product 5 - Graphic Print Tee
  { id: 14, productId: 5, author: 'Lucas N.', rating: 4, text: 'Love the unique graphic. Fabric is soft and the print has held up well through many washes.' },
  { id: 15, productId: 5, author: 'Grace L.', rating: 3, text: 'Nice tee but the graphic cracked slightly after a few washes. Still wearable though.' },
  { id: 16, productId: 5, author: 'Henry V.', rating: 5, text: 'Great quality tee, fits perfectly. The design is exactly as shown and gets lots of attention.' },

  // Product 6 - Straight Leg Denim Jeans
  { id: 17, productId: 6, author: 'Mia J.', rating: 5, text: 'Perfect jeans. The mid-wash is very versatile and the stretch makes them extremely comfortable.' },
  { id: 18, productId: 6, author: 'Elijah A.', rating: 4, text: 'Great fit and durable denim. A little stiff at first but softened up nicely after a few wears.' },
  { id: 19, productId: 6, author: 'Scarlett Q.', rating: 3, text: 'Jeans are fine but the sizing is a bit inconsistent. I measured carefully and they were still slightly off.' },

  // Product 7 - Merino Wool Crewneck Sweater
  { id: 20, productId: 7, author: 'Benjamin X.', rating: 5, text: 'Incredibly soft and warm. No itching at all. The temperature regulation is real — perfect for all seasons.' },
  { id: 21, productId: 7, author: 'Amelia Z.', rating: 5, text: 'Luxury feel at a fair price. Washed carefully on wool cycle and it came out perfect.' },
  { id: 22, productId: 7, author: 'Sebastian Y.', rating: 4, text: 'Very comfortable sweater. The fit is slightly relaxed which I love for layering under jackets.' },

  // Product 8 - Tailored Blazer
  { id: 23, productId: 8, author: 'Charlotte E.', rating: 5, text: 'Impeccable cut. The check pattern is subtle and sophisticated. Looks great dressed up or down.' },
  { id: 24, productId: 8, author: 'Jack U.', rating: 4, text: 'Very sharp blazer. Fits well off the rack with minimal tailoring needed. Lining feels quality.' },
  { id: 25, productId: 8, author: 'Harper I.', rating: 3, text: 'Nice blazer but the pockets are sewn shut. Had to open them myself which felt risky on a premium item.' },

  // Product 9 - Linen Summer Shirt
  { id: 26, productId: 9, author: 'Theodore O.', rating: 5, text: 'Exactly what a summer shirt should be. Breathable, lightweight, and it gets softer every wash.' },
  { id: 27, productId: 9, author: 'Evelyn T.', rating: 4, text: 'Great linen shirt, wrinkles easily but that is the nature of linen. Looks intentionally relaxed.' },
  { id: 28, productId: 9, author: 'Owen R.', rating: 4, text: 'Lovely quality. The spread collar works well unbuttoned for a casual look. Good value.' },

  // Product 10 - Cargo Jogger Pants
  { id: 29, productId: 10, author: 'Abigail C.', rating: 4, text: 'Super comfortable everyday pants. The cargo pockets are genuinely useful and not just decorative.' },
  { id: 30, productId: 10, author: 'William M.', rating: 3, text: 'Comfortable fit but the elastic waistband feels a bit cheap. Still good for lounging around.' },
  { id: 31, productId: 10, author: 'Lily B.', rating: 5, text: 'My favourite loungewear trousers. The taper is just right — not too baggy, not too tight.' },

  // Product 11 - Essential Pullover Hoodie
  { id: 32, productId: 11, author: 'James K.', rating: 4, text: 'Clean minimal design, good weight. Nothing flashy but exactly what a classic hoodie should be.' },
  { id: 33, productId: 11, author: 'Penelope S.', rating: 5, text: 'Wear this almost every day. Holds its shape wash after wash. The double-lined hood is a great touch.' },
  { id: 34, productId: 11, author: 'Ryan D.', rating: 3, text: 'Decent hoodie but the kangaroo pocket seams came slightly loose. Easy to fix but still.' },

  // Product 12 - Washed Denim Jacket
  { id: 35, productId: 12, author: 'Zoe F.', rating: 5, text: 'Love the vintage wash finish. Pairs with everything and the fit is classic trucker perfection.' },
  { id: 36, productId: 12, author: 'Aiden G.', rating: 4, text: 'Great jacket. The wash is nicely done — not overdone. Gets better looking with every wear.' },
  { id: 37, productId: 12, author: 'Nora H.', rating: 2, text: 'The denim is thinner than expected. More of a spring jacket than anything that will handle cold.' },

  // Product 13 - Oversized Drop-Shoulder Tee
  { id: 38, productId: 13, author: 'Caleb J.', rating: 5, text: 'Perfect oversized fit. The garment dye gives it such a cool worn-in look straight from the bag.' },
  { id: 39, productId: 13, author: 'Stella L.', rating: 4, text: 'Really love the relaxed silhouette. Heavyweight cotton feels premium. Sizing is very generous.' },
  { id: 40, productId: 13, author: 'Isaiah N.', rating: 3, text: 'Nice tee but I wish there were more color options. The oversized cut is on trend and comfortable.' },

  // Product 14 - Slim Tapered Trousers
  { id: 41, productId: 14, author: 'Violet P.', rating: 5, text: 'These hold their shape all day without any pressing. The pleat front gives a very polished look.' },
  { id: 42, productId: 14, author: 'Elias Q.', rating: 4, text: 'Smart and comfortable. The poly-viscose blend drapes beautifully. Perfect for the office.' },
  { id: 43, productId: 14, author: 'Aurora R.', rating: 4, text: 'Great trousers for the price. Hidden pockets are clever. Washes well and dries quickly.' },

  // Product 15 - Quarter-Zip Fleece Pullover
  { id: 44, productId: 15, author: 'Grayson S.', rating: 5, text: 'My go-to mid-layer for hiking. Lightweight yet genuinely warm. The front zip pocket is handy.' },
  { id: 45, productId: 15, author: 'Layla T.', rating: 4, text: 'Cozy and practical. The quarter zip makes it easy to vent when you warm up. Good fit.' },
  { id: 46, productId: 15, author: 'Dominic U.', rating: 3, text: 'Comfortable fleece but pills fairly quickly on the arms. Fine for casual use, not heavy duty.' },

  // Product 16 - Relaxed Fit Shorts
  { id: 47, productId: 16, author: 'Elena V.', rating: 4, text: 'Very comfortable shorts. The drawstring waist means they fit perfectly. Great for summer.' },
  { id: 48, productId: 16, author: 'Ezra W.', rating: 5, text: 'These have become my summer staple. Soft twill, great fit, and the length is just right.' },
  { id: 49, productId: 16, author: 'Naomi X.', rating: 3, text: 'Decent shorts but the pockets are a bit shallow. Otherwise comfortable and well-made.' },

  // Product 17 - Striped Long Sleeve Shirt
  { id: 50, productId: 17, author: 'Axel Y.', rating: 5, text: 'Love the nautical stripe look. Soft brushed cotton is incredibly comfortable for a long sleeve.' },
  { id: 51, productId: 17, author: 'Piper Z.', rating: 4, text: 'Really nice shirt. The stripe is bold without being loud. Curved hem looks great untucked.' },
  { id: 52, productId: 17, author: 'Silas A.', rating: 3, text: 'Good shirt but the sleeves are a touch long for me. Overall quality is solid though.' },

  // Product 18 - Skinny Fit Black Jeans
  { id: 53, productId: 18, author: 'Ruby B.', rating: 5, text: 'Perfect black skinny jeans. The stretch denim is comfortable and the color is a deep true black.' },
  { id: 54, productId: 18, author: 'Felix C.', rating: 4, text: 'Great fit and the black has stayed dark through many washes. Very versatile wardrobe staple.' },
  { id: 55, productId: 18, author: 'Iris D.', rating: 2, text: 'The waistband digs in uncomfortably. The denim quality is fine but the cut does not work for me.' },

  // Product 19 - Bomber Jacket
  { id: 56, productId: 19, author: 'Finn E.', rating: 5, text: 'Great bomber. The olive color is perfect and the satin-feel shell looks really premium.' },
  { id: 57, productId: 19, author: 'Luna F.', rating: 4, text: 'Stylish and well-made. The ribbed trim holds its shape nicely. Good for mild weather.' },
  { id: 58, productId: 19, author: 'Jasper G.', rating: 4, text: 'Clean design and fits true to size. Not super warm but great as a transitional jacket.' },

  // Product 20 - Polo Shirt
  { id: 59, productId: 20, author: 'Hazel H.', rating: 5, text: 'Classic pique polo done right. Fabric weight is perfect and the placket stays flat all day.' },
  { id: 60, productId: 20, author: 'Leo I.', rating: 4, text: 'Smart and comfortable. Works equally well on the golf course and at a casual dinner.' },
  { id: 61, productId: 20, author: 'Clara J.', rating: 3, text: 'Nice polo but the collar curls up at the points after washing. Iron carefully to fix.' },

  // Product 21 - Wide Leg Trousers
  { id: 62, productId: 21, author: 'Miles K.', rating: 5, text: 'These drape beautifully. Lightweight crepe fabric moves perfectly and the high waist is very flattering.' },
  { id: 63, productId: 21, author: 'Rosie L.', rating: 5, text: 'Effortlessly stylish. I wear these to work and out in the evenings — incredibly versatile.' },
  { id: 64, productId: 21, author: 'Hugo M.', rating: 3, text: 'Nice trousers but the crepe fabric wrinkles easily. Hang them up right away after washing.' },

  // Product 22 - Cable Knit Sweater
  { id: 65, productId: 22, author: 'Freya N.', rating: 5, text: 'Chunky, cozy, and gorgeous. The cable pattern is beautifully done and the fit is wonderfully relaxed.' },
  { id: 66, productId: 22, author: 'Theo O.', rating: 4, text: 'Very warm and the drop shoulders look great. Wool-acrylic blend means it is easy to care for.' },
  { id: 67, productId: 22, author: 'Esme P.', rating: 4, text: 'Lovely sweater. Gets a few pulls but that is expected with cable knit. Still looks amazing.' },

  // Product 23 - Tech Fleece Joggers
  { id: 68, productId: 23, author: 'Rex Q.', rating: 5, text: 'Best joggers I have bought. The tech fleece is lightweight but warm and the taper is perfect.' },
  { id: 69, productId: 23, author: 'Wren R.', rating: 4, text: 'Great for the gym and for lounging. The zippered cuffs are a nice detail. Deep pockets too.' },
  { id: 70, productId: 23, author: 'Nova S.', rating: 3, text: 'Comfortable but the fleece attracted a lot of lint. Keep a lint roller handy.' },

  // Product 24 - Cropped Windbreaker
  { id: 71, productId: 24, author: 'Jude T.', rating: 5, text: 'Exactly what I needed. Packs into the chest pocket easily and the water resistance actually works.' },
  { id: 72, productId: 24, author: 'Lyra U.', rating: 4, text: 'Love the cropped length. Lightweight and packable — perfect for unpredictable spring weather.' },
  { id: 73, productId: 24, author: 'Caden V.', rating: 3, text: 'Good windbreaker but runs small. Size up for a more comfortable fit, especially over layers.' },

  // Product 25 - Vintage Wash Tee
  { id: 74, productId: 25, author: 'Blair W.', rating: 5, text: 'Looks authentically vintage right out of the bag. The boxy fit and raw neck are spot on.' },
  { id: 75, productId: 25, author: 'Sage X.', rating: 4, text: 'Great tee with real character. The garment wash gives it a soft lived-in feel from day one.' },
  { id: 76, productId: 25, author: 'Rowan Y.', rating: 4, text: 'Love this tee. The slightly boxy fit works really well. Good quality for the price.' },

  // Product 26 - Ribbed Turtleneck
  { id: 77, productId: 26, author: 'Eden Z.', rating: 5, text: 'The perfect slim turtleneck. Merino blend is soft and stretchy — no itching whatsoever.' },
  { id: 78, productId: 26, author: 'Arlo A.', rating: 5, text: 'My winter wardrobe essential. Pairs beautifully under blazers or worn alone. Excellent quality.' },
  { id: 79, productId: 26, author: 'Blythe B.', rating: 3, text: 'Nice fit but the turtleneck sits a bit high for comfort. Might just be a personal preference.' },

  // Product 27 - Linen Drawstring Shorts
  { id: 80, productId: 27, author: 'Cruz C.', rating: 5, text: 'These are my beach holiday staple. Incredibly light and breathable. Dry quickly after a swim too.' },
  { id: 81, productId: 27, author: 'Dove D.', rating: 4, text: 'Great linen shorts. Wrinkle easily but in a charming way. Very comfortable in warm weather.' },
  { id: 82, productId: 27, author: 'Fen E.', rating: 4, text: 'Perfect summer shorts. The drawstring waist is adjustable and the linen softens after washing.' },

  // Product 28 - Flannel Check Shirt
  { id: 83, productId: 28, author: 'Glen F.', rating: 5, text: 'Classic flannel done perfectly. Incredibly soft and the check pattern is bold and timeless.' },
  { id: 84, productId: 28, author: 'Haven G.', rating: 4, text: 'Great layering shirt. The brushed cotton is super soft and it looks great open over a tee.' },
  { id: 85, productId: 28, author: 'Indigo H.', rating: 3, text: 'Nice shirt but a bit boxy for my taste. Works well as an overshirt but not great tucked in.' },

  // Product 29 - Distressed Slim Jeans
  { id: 86, productId: 29, author: 'Jett I.', rating: 5, text: 'The distressing looks natural, not cheap. Stretch denim keeps its shape all day. Love these.' },
  { id: 87, productId: 29, author: 'Kestrel J.', rating: 4, text: 'Really good jeans. The slim fit is flattering and the distressing is subtle enough to be versatile.' },
  { id: 88, productId: 29, author: 'Lake K.', rating: 2, text: 'The distressed areas frayed further after a few washes. Not ideal for jeans at this price.' },

  // Product 30 - Oversized Coach Jacket
  { id: 89, productId: 30, author: 'Marsh L.', rating: 5, text: 'Brilliant jacket. The nylon shell feels durable and the oversized fit is exactly on trend.' },
  { id: 90, productId: 30, author: 'North M.', rating: 4, text: 'Love the coach jacket silhouette. Snap buttons are satisfying to use and the back yoke looks great.' },
  { id: 91, productId: 30, author: 'Ocean N.', rating: 3, text: 'Good jacket but the snap buttons feel a little flimsy. Hope they hold up with regular use.' },
]

export default reviews
