
const MONTHS=["January","February","March","April","May","June","July","August","September","October","November","December"];
const M=[
[1,1,2024,"Donye Taylor launches Nuclei, a home goods brand that sells philosophies as products."],
[1,2,2018,"Coachella announces Beyoncé as the first Black woman to headline the festival."],
[1,3,1987,"Aretha Franklin becomes the first woman inducted into the Rock & Roll Hall of Fame."],
[1,3,2024,"Katt Williams sits down on Club Shay Shay and delivers a viral hour of comedic candor."],
[1,4,2023,"Nicki Minaj sets the record for most years charting on the Billboard Hot 100 by a female rapper."],
[1,9,1866,"Fisk University is founded in Nashville."],
[1,10,2023,"Quinta Brunson wins a Golden Globe for a comedy she created, wrote and stars in."],
[1,15,1929,"Dr. Martin Luther King Jr. is born."],
[1,17,1997,"Love Jones premieres at Sundance."],
[1,18,1975,"The Jeffersons premieres, the first sitcom built around Black upward mobility."],
[1,20,2009,"Barack Obama is inaugurated as the 44th President of the United States."],
[1,25,2003,"Serena Williams completes the Serena Slam, holding all four Grand Slam titles at once."],
[1,26,2020,"Nipsey Hussle wins two Grammys, for “Racks in the Middle” and “Higher.”"],
[1,27,1991,"Whitney Houston sings the National Anthem at Super Bowl XXV."],
[1,29,1996,"Tyra Banks becomes the first Black woman on the cover of GQ."],
[2,1,2025,"UCLA gymnast Jordan Chiles scores a perfect 10 on floor."],
[2,4,2007,"Prince plays his Super Bowl halftime show in the rain."],
[2,5,2023,"Tems becomes the first Nigerian woman to win a Grammy."],
[2,5,2023,"Viola Davis becomes an EGOT winner."],
[2,8,2004,"OutKast becomes the first rap group to win Album of the Year."],
[2,9,1907,"Alfred “Chief” Anderson, the father of Black aviation and trainer of the Tuskegee Airmen, is born."],
[2,10,2004,"Kanye West releases The College Dropout."],
[2,11,2016,"Yeezy Season 3 turns Madison Square Garden into a fashion show, album release and live event at once."],
[2,11,1990,"Nelson Mandela walks free."],
[2,12,1909,"The NAACP is founded."],
[2,12,2018,"Kehinde Wiley and Amy Sherald unveil the official portraits of Barack and Michelle Obama."],
[2,13,1996,"Tupac releases All Eyez on Me."],
[2,14,2023,"Pharrell Williams is named creative director of Louis Vuitton Men's."],
[2,15,1974,"Good Times airs “The Black Jesus,” a landmark episode on Black spirituality."],
[2,16,2018,"Black Panther opens in the U.S. and becomes a global phenomenon."],
[2,22,1989,"DJ Jazzy Jeff & The Fresh Prince win the first rap Grammy."],
[2,24,1999,"Lauryn Hill wins five Grammys for The Miseducation of Lauryn Hill."],
[2,24,2019,"Spike Lee wins his first Oscar."],
[2,26,1983,"Michael Jackson's “Beat It” tops the charts."],
[2,26,2017,"Moonlight wins Best Picture."],
[2,27,1998,"Erykah Badu wins Best New Artist at the Soul Train Awards."],
[2,29,1940,"Hattie McDaniel becomes the first Black Oscar winner."],
[3,1,1864,"Rebecca Lee Crumpler becomes the first Black woman in the U.S. to earn a medical degree."],
[3,6,2012,"Chief Keef records “I Don't Like” at 16 and launches Chicago drill."],
[3,14,2022,"The all-Black, all-women 6888th Battalion receives the Congressional Gold Medal."],
[3,16,1827,"Freedom's Journal, the first Black-owned newspaper in the U.S., is published in New York."],
[3,18,1970,"Queen Latifah is born."],
[3,21,1986,"Debi Thomas becomes the first Black figure skater to win a world title."],
[3,25,1983,"Michael Jackson moonwalks for the first time on Motown 25."],
[3,25,1985,"Prince wins the Oscar for Purple Rain."],
[3,26,2018,"Virgil Abloh is named artistic director of Louis Vuitton menswear."],
[3,28,2001,"Alicia Keys releases “Fallin'.”"],
[3,31,1988,"Toni Morrison wins the Pulitzer Prize for Beloved."],
[4,5,2012,"Kerry Washington leads Scandal, the first network drama with a Black woman lead in decades."],
[4,6,1909,"Matthew Henson becomes one of the first people to reach the North Pole."],
[4,7,1940,"Booker T. Washington becomes the first Black American on a U.S. postage stamp."],
[4,14,2018,"Beyoncé headlines Coachella. The internet calls it Beychella."],
[4,16,2018,"Kendrick Lamar wins the Pulitzer Prize for Music for DAMN."],
[4,21,2000,"Love & Basketball opens in theaters."],
[4,23,1872,"Charlotte E. Ray becomes the first Black woman lawyer in the U.S."],
[4,23,2016,"Beyoncé releases Lemonade."],
[4,25,2001,"Destiny's Child releases “Survivor.”"],
[5,4,2022,"Tems becomes the first African woman to debut at No. 1 on a Billboard chart."],
[5,10,1994,"Nelson Mandela is inaugurated as South Africa's first Black president."],
[5,10,2019,"Rihanna launches Fenty with LVMH, the first woman of color to head an LVMH house."],
[5,13,1991,"John Singleton premieres Boyz n the Hood at Cannes. He is 23, and the room gives him a 20-minute standing ovation."],
[5,16,2018,"Kerry James Marshall's Past Times sells for $21.1 million."],
[5,17,1954,"Brown v. Board of Education rules school segregation unconstitutional."],
[5,19,1925,"Malcolm X is born."],
[5,19,1989,"Do the Right Thing premieres at Cannes."],
[5,19,2019,"Robert F. Smith pledges to pay off the student debt of Morehouse's class of 2019."],
[5,19,2023,"Kaytranada and Aminé release Kaytraminé."],
[5,24,2005,"Rihanna releases “Pon de Replay.”"],
[5,25,2004,"Kanye West releases “Jesus Walks.”"],
[5,29,1992,"Sister Act hits theaters."],
[5,29,2025,"Melissa Koby becomes the first Black artist commissioned for U.S. Open theme art."],
[6,2,2014,"Rihanna wears the Swarovski crystal gown to the CFDA Fashion Awards."],
[6,2,2020,"Blackout Tuesday spreads across social media."],
[6,5,1987,"Mae C. Jemison is admitted to NASA's astronaut training program."],
[6,7,1958,"Prince is born in Minneapolis."],
[6,8,2002,"Serena beats Venus in the French Open final."],
[6,10,1972,"Soul Train airs its first national episode."],
[6,10,2008,"Lil Wayne releases Tha Carter III."],
[6,11,2002,"Lauryn Hill's MTV Unplugged goes platinum."],
[6,12,1967,"Loving v. Virginia makes interracial marriage legal nationwide."],
[6,13,1967,"Thurgood Marshall is nominated to the Supreme Court."],
[6,13,2019,"Missy Elliott is inducted into the Songwriters Hall of Fame."],
[6, 14, 2022, "Rihanna becomes the youngest self-made billionaire in America, per Forbes."],
[6, 16, 1976, "The Jacksons premieres on CBS, the first primetime variety show fully headlined by a Black family."],
[6, 16, 1979, "Donna Summer holds the No. 1 single and No. 1 album at the same time with “Hot Stuff” and Bad Girls."],
[6, 17, 2021, "Juneteenth becomes a U.S. federal holiday."],
[6, 19, 2016, "LeBron James leads the Cavaliers to Cleveland's first NBA championship."],
[6, 25, 1984, "Prince releases Purple Rain and goes on to top the album, single and box office charts at once."],
[6, 27, 2000, "Nelly releases Country Grammar."],
[7, 1, 1936, "Langston Hughes publishes “Let America Be America Again.”"],
[7, 3, 1995, "D'Angelo releases Brown Sugar and launches the neo-soul movement."],
[7, 3, 2012, "Frank Ocean opens up about love on Tumblr, one of the first mainstream R&B stars to do so."],
[7, 3, 2019, "California signs the CROWN Act, the first law protecting Black hair as an expression of race."],
[7, 5, 1975, "Arthur Ashe becomes the first Black man to win the Wimbledon men's singles title."],
[7, 10, 2012, "Frank Ocean releases Channel Orange and redefines R&B."],
[7, 11, 1972, "Curtis Mayfield releases the Super Fly soundtrack."],
[7, 14, 1885, "Sarah E. Goode becomes one of the first Black women to receive a U.S. patent, for her cabinet bed."],
[7, 21, 1864, "The New Orleans Tribune, the first Black daily newspaper in the U.S., publishes its first issue."],
[7, 21, 2024, "Serena Page and Kordell Beckham become the first Black couple to win Love Island USA."],
[7, 29, 2022, "Beyoncé releases Renaissance and brings house and disco to a new generation."],
[8, 1, 1974, "Beverly Johnson becomes the first Black woman on the cover of American Vogue."],
[8, 3, 1995, "OutKast wins Best New Rap Group at The Source Awards. André 3000: “The South got somethin' to say.”"],
[8, 3, 2004, "Crime Mob releases “Stilettos (Pumps).”"],
[8, 6, 1962, "Jamaica gains independence."],
[8, 10, 1998, "Lauryn Hill releases “Doo Wop (That Thing).”"],
[8, 11, 1973, "DJ Kool Herc throws a back-to-school party in the Bronx. Hip-hop is born."],
[8, 12, 1981, "IBM releases its first personal computer, co-designed by engineer Mark Dean."],
[8, 13, 1993, "AND1 is founded in Philadelphia and takes streetball to the world."],
[8, 15, 1985, "Nipsey Hussle is born."],
[8, 24, 2016, "Los Angeles celebrates its first Kobe Bryant Day, 8/24."],
[8, 25, 2006, "OutKast's Idlewild opens in theaters."],
[8, 27, 2021, "Nia DaCosta's Candyman opens at No. 1, making her the first Black woman director with a No. 1 box office debut."],
[8, 28, 1963, "Dr. King delivers “I Have a Dream” at the March on Washington."],
[8, 29, 2021, "Myles Rowe becomes the first Black driver to win an INDYCAR-sanctioned race."],
[9, 2, 2022, "Serena Williams plays her final U.S. Open match."],
[9, 8, 1986, "Oprah Winfrey becomes the first Black woman to host a nationally syndicated talk show."],
[9, 8, 2017, "Rihanna launches Fenty Beauty."],
[9, 9, 1999, "Lauryn Hill wins four MTV VMAs."],
[9, 9, 2023, "Coco Gauff wins her first Grand Slam at the U.S. Open."],
[9, 11, 2001, "Jay-Z releases The Blueprint."],
[9, 12, 1992, "Mae Jemison becomes the first Black woman in space."],
[9, 12, 2020, "Naomi Osaka wins the U.S. Open, using her platform to speak out for justice."],
[9, 16, 2002, "Missy Elliott releases “Work It.”"],
[9, 17, 1983, "Vanessa Williams becomes the first Black Miss America."],
[9, 20, 1984, "The Cosby Show premieres."],
[9, 24, 1991, "A Tribe Called Quest releases The Low End Theory."],
[9, 24, 2016, "The National Museum of African American History and Culture opens in Washington."],
[9, 28, 2025, "Kai Cenat becomes the first streamer to reach one million active subscribers on Twitch."],
[9, 29, 1998, "OutKast releases Aquemini."],
[9, 29, 2000, "Remember the Titans opens in theaters."],
[10, 2, 1967, "Thurgood Marshall is sworn in as the first Black Supreme Court justice."],
[10, 7, 1972, "The Jackson 5 perform on Soul Train."],
[10, 8, 2025, "Rolling Stone names Missy Elliott's “Get Ur Freak On” the greatest song of the 21st century."],
[10, 9, 2016, "Issa Rae's Insecure premieres on HBO."],
[10, 14, 1964, "Dr. King wins the Nobel Peace Prize at 35, then the youngest recipient ever."],
[10, 15, 1994, "Brandy's debut album climbs the R&B charts."],
[10, 15, 2010, "A Jean-Michel Basquiat retrospective opens at the Musée d'Art Moderne in Paris."],
[10, 24, 2024, "Renell Medrano launches the first issue of ICE Magazine."],
[10, 26, 2010, "Willow Smith releases “Whip My Hair.”"],
[10, 30, 1974, "Muhammad Ali wins back the heavyweight title in the Rumble in the Jungle."],
[11, 2, 2016, "Beyoncé performs at the CMA Awards with The Chicks."],
[11, 4, 1989, "Janet Jackson's Rhythm Nation 1814 tops the charts."],
[11, 4, 2008, "Barack Obama is elected the first Black President of the United States."],
[11, 5, 1968, "Shirley Chisholm is elected to Congress, the first Black woman to serve there."],
[11, 7, 2008, "Usher's Confessions is certified Diamond."],
[11, 9, 1993, "Wu-Tang Clan releases Enter the Wu-Tang (36 Chambers)."],
[11, 13, 1951, "Janet Collins debuts at the Metropolitan Opera, its first Black prima ballerina."],
[11, 13, 2020, "Future and Lil Uzi Vert release Pluto x Baby Pluto."],
[11, 14, 1960, "Ruby Bridges walks into William Frantz Elementary in New Orleans."],
[11, 15, 1994, "TLC releases CrazySexyCool."],
[11, 18, 1992, "Spike Lee's Malcolm X opens, starring Denzel Washington."],
[11, 29, 1982, "Michael Jackson releases Thriller, on its way to becoming the best-selling album of all time."],
[12, 1, 1955, "Rosa Parks keeps her seat in Montgomery."],
[12, 5, 1955, "The Montgomery Bus Boycott begins."],
[12, 5, 1986, "Wesley Snipes makes his first TV appearance, on Miami Vice."],
[12, 6, 1865, "The 13th Amendment is ratified."],
[12, 10, 1964, "Dr. King accepts the Nobel Peace Prize in Oslo."],
[12, 11, 2019, "Lizzo is named TIME's Entertainer of the Year."],
[12, 18, 1970, "DMX is born."],
[12, 18, 2001, "Jay-Z releases MTV Unplugged with The Roots."],
[12, 31, 1862, "Watch Night: Black communities gather in churches to welcome the Emancipation Proclamation at midnight."]
];

/* 2027 edition: from the Black History Year sheet, 2027 tab, rows marked On Calendar */
const M27=[
[1, 1, 1804, "Haiti officially declared independence from France following a successful, historic revolution, becoming the world's first free Black republic and the first independent nation in the Latin American and Caribbean region."],
[1, 3, 1969, "Shirley Chisholm is sworn into Congress, becoming the first Black woman to serve in the U.S. Congress."],
[1, 6, 1973, "Misa Hylton, fashion stylist, creative director and designer is born."],
[1, 7, 1985, "Lewis Hamilton, a British Formula 1 driver and one of the greatest competitors in the sport's history, is born."],
[1, 7, 2022, "Law Roach became the first recipient of the CFDA's Stylist Award."],
[1, 8, 1977, "Pauli Murray becomes the first Black woman ordained as an Episcopal priest in the United States."],
[1, 10, 2017, "President Obama delivers his farewell address to the nation in his hometown of Chicago, Illinois."],
[1, 12, 1959, "Berry Gordy Jr. founds Tamla Records with an $800 family loan, laying the foundation for Motown and one of the most influential Black-owned music enterprises in history."],
[1, 13, 1990, "Douglas Wilder was inaugurated as governor of Virginia, becoming the first Black person elected governor of any U.S. state."],
[1, 15, 2026, "IShowSpeed became the first content creator to have livestreamed from inside the Great Pyramid of Giza in Egypt."],
[1, 17, 2003, "That's So Raven premiered on Disney Channel, making Raven Symoné the first Black woman to have her name featured in the title of a Disney Channel comedy series. The sitcom became the network's first series to reach 100 episodes."],
[1, 21, 1987, "Aretha Franklin becomes the first woman inducted into the Rock & Roll Hall of Fame."],
[1, 22, 2026, "Sinners becomes the most oscar nominated movie in history."],
[1, 22, 2026, "Ruth E. Carter earned her fifth Academy Award nomination, becoming the most Oscar-nominated Black woman in history."],
[1, 25, 1972, "Shirley Chisholm announces her historic presidential campaign, becoming the first Black woman to seek a major party's presidential nomination."],
[1, 26, 2026, "Kanye West published a public apology, a full-page open letter advertisement titled \"To Those I've Hurt\", to the Black community in the Wall Street Journal."],
[1, 27, 1961, "Opera icon Leontyne Price made her debut at the Metropolitan Opera House in New York City, breaking racial barriers in the classical music world."],
[2, 1, 2026, "Kendrick Lamar became the most Grammy-awarded rapper in history, earning his 27th Grammy Award."],
[2, 2, 1897, "Inventor Alfred L. Cralle receives patent for the ice cream scooper."],
[2, 3, 1870, "The Fifteenth Amendment was ratified, prohibiting the denial of voting rights based on race."],
[2, 13, 2022, "Erin Jackson becomes the first Black woman in history to win an individual gold medal at the Winter Olympics, claiming victory in the women's 500-meter speed skating event at the Beijing Games."],
[2, 14, 1942, "Huey P. Newton, the political activist and co-founder of the Black Panther Party, was born."],
[2, 15, 2024, "Zendaya and stylist Law Roach redefine red-carpet press fashion at the Dune: Part Two premiere, transforming Thierry Mugler’s archival 1995 robot suit into a global cultural moment that cemented their influence as Black visionaries in high fashion."],
[2, 17, 1998, "Destiny's Child released their self-titled debut studio album under Columbia Records with the original lineup. It launched the career of one of the best-selling vocal groups of all time."],
[2, 19, 1992, "At the age 24, John Singleton became the first Black filmmaker nominated for the Academy Award for Best Director (for Boyz n the Hood)."],
[2, 21, 1961, "Otis Boykin received a patent for an improved electrical resistor that later became an important component in computers, televisions, radios, and guided missile systems."],
[2, 23, 2026, "PinkPantheress was named the 2026 BRIT Awards Producer of the Year, making history as the first woman and the youngest artist to win the prestigious award since the category began in 1977."],
[2, 25, 1870, "Hiram Rhodes Revels took his seat, becoming the first African American to serve in the United States Senate."],
[2, 26, 2026, "Corhonda “Hooda Brown” Dawson makes history, setting a Guinness World Record as the fastest person to scuba dive on all seven continents in just 11 days, 19 hours, and 23 minutes, breaking barriers for Black women in global exploration."],
[2, 27, 2026, "A$AP Rocky received the Vanguard Award for Fashion at the NAACP Image Awards."],
[2, 28, 2026, "DonYé Taylor, hosted the first Nuclei pop-up for the Black Standard Time calendar."],
[2, 28, 2026, "\"Sinners\" won 13 NAACP Image Awards including Outstanding Motion Picture."],
[2, 28, 2026, "Salt-N-Pepa were inducted into the NAACP Image Awards Hall of Fame."],
[2, 28, 2026, "At the 57th NAACP Image Awards, Viola Davis received the Chairman’s Award for her cultural influence and commitment to social change, while Colman Domingo received the President’s Award for his contributions to public service, advocacy, and Black representation in entertainment."],
[3, 1, 1966, "Donyale Luna became the first Black model to appear on the cover of Vogue (British edition)."],
[3, 2, 2026, "Anifa Mvuemba announced she was stepping down as CEO of Hanifa and pausing production, citing a desire to prioritize peace and personal well-being.This date is etched into Black history not as a moment of defeat, but as a revolutionary reclamation of peace over the relentless demands of the global fashion industry."],
[3, 5, 2026, "The National Association of Black Bookstores launches the National Black-Owned Bookstore Directory, a first-of-its-kind listing of 306 Black-owned bookstores across the U.S., including brick-and-mortar shops, mobile stores, and online sellers."],
[3, 7, 1965, "State troopers violently attacked 600 peaceful civil rights marchers crossing the Edmund Pettus Bridge in Selma, Alabama, to demand voting rights on what is known as \"Bloody Sunday\""],
[3, 8, 2026, "Nathan Martin becomes the first U.S.-born Black runner to win the Los Angeles Marathon in its 41-year history."],
[3, 9, 2021, "Nadine Ijewere becomes first Black woman to shoot a cover for American Vogue."],
[3, 11, 1959, "Lorraine Hansberry’s “A Raisin In the Sun” opens at Barrymore Theater, New York, the first play by a Black woman to premiere on Broadway."],
[3, 12, 1917, "The first all-Black Girl Scout troop was officially chartered."],
[3, 13, 1773, "Jean Baptiste Pointe Du Sable established a trading post that would become the cornerstone of what we now know as Chicago. Located strategically at the intersection of Lake Michigan and the Chicago River, this post served as a crucial meeting point for traders and Indigenous peoples."],
[3, 14, 2017, "Smino debut studio album \"blkswn\" became universally acclaimed and named one of Rolling Stone's \"40 Best Rap Albums of the Year\""],
[3, 15, 2026, "Michael B. Jordan won the Best Actor Oscar for \"Sinners\""],
[3, 15, 2026, "Autumn Durald Arkapaw became the first woman ever to win the Oscar for Best Cinematography."],
[3, 15, 2026, "Ryan Coogler became the second Black filmmaker to win the Original Screenplay Oscar."],
[3, 19, 1939, "Langston Hughes founded the New Negro Theater in Los Angeles, California."],
[3, 24, 2023, "The Smithsonian launched Afrofuturism: A History of Black Futures. This exhibit highlighted decades of transformative Black cultural identity and Afrofuturist fashion across the diaspora."],
[3, 25, 1843, "Explorer Jacob Dodson, a free-born Black man from Washington, D.C., sets out in Search of the Northwest Passage at the age 18."],
[3, 28, 1987, "Don Cornelius launched the inaugural Soul Train Music Awards due to American award shows historically overlooking R&B and rap. It was the first live awards show to recognize rap music, featuring iconic performances from legends like Whitney Houston and Stevie Wonder."],
[3, 29, 2026, "The viral \"Not Tonight\" dance challenge (often called #theriko) was created by TikTok creator Riko."],
[4, 2, 1984, "Georgetown University men's basketball coach John Thompson Jr. became the first Black head coach to win an NCAA Division I men's basketball championship."],
[4, 3, 2006, "Robin Givhan made journalism history by winning the Pulitzer Prize for Criticism, marking the first time the award was given to a fashion writer."],
[4, 4, 2014, "Lupita Nyong'o was announced as Lancôme's first Black global brand ambassador."],
[4, 5, 2012, "Scandal premiered and Kerry Washington became the first Black woman to lead a U.S. network drama in nearly 40 years. Olivia Pope changed the visual language of Black women on primetime television."],
[4, 8, 1974, "Atlanta Braves slugger Hank Aaron hit his 715th career home run against the Los Angeles Dodgers, breaking Babe Ruth’s long-standing all-time home run record."],
[4, 9, 2026, "\"The 4 in the 5\" makes their first post on IG & Tik Tok : a viral TikTok series that follows four young women, Yvanna, Madisen, Drew, and Gabriela, who document the lives and friendships of four young women across New York City's five boroughs."],
[4, 10, 2026, "Grace Ladoja becomes first African woman to design a shoe for Nike."],
[4, 11, 1881, "Spelman College, one of the nation's premier Historically Black Colleges and Universities (HBCUs) for women, was founded in Atlanta, Georgia."],
[4, 13, 1964, "Sidney Poitier made history as the first Black person to win the Academy Award for Best Actor."],
[4, 14, 2026, "Doja Cat becomes the first female rapper to headline Coachella."],
[4, 15, 1990, "In Living Color premiered on Fox."],
[4, 15, 2026, "Celia Cruz is the Rock & Roll Hall of Fame's first predominantly Spanish-language inductee."],
[4, 18, 1980, "Zimbabwe officially achieved independence from the United Kingdom, ending decades of white-minority rule under the unrecognized state of Rhodesia."],
[4, 18, 2026, "Ryan Coogler's \"Sinners\" opened in theaters nationwide."],
[4, 19, 1999, "The Boondocks made its national syndicated newspaper debut before it appeared on Adult Swim years later."],
[4, 20, 1939, "Billie Holiday released her haunting and historically significant rendition of \"Strange Fruit,\" a powerful protest song against lynchings."],
[4, 21, 2000, "Love & Basketball was released. It eventually became such an enduring Black film that the Library of Congress selected it for the National Film Registry."],
[4, 23, 1903, "Entrepreneur and financier Maggie Lena Walker chartered the St. Luke Penny Savings Bank in Richmond, Virginia, becoming the first Black woman in the United States to establish and serve as president of a bank."],
[4, 26, 1994, "OutKast released their groundbreaking debut album, Southernplayalisticadillacmuzik."],
[4, 28, 1971, "Samuel L. Gravely, Jr. became the first Black U.S. Navy admiral in the entire history of the U.S. Navy."],
[4, 30, 1963, "Inspired by the American Civil Rights Movement, the Bristol Bus Boycott began in Bristol, England, protesting the Bristol Omnibus Company's refusal to employ Black and Asian bus crews."],
[5, 1, 2024, "The Kendrick Lamar–Drake rap feud dominated internet culture following the release of \"Euphoria\" on April 30, sparking widespread discussion, memes, and reactions across social media."],
[5, 2, 1990, "Technology pioneer Art McGee launched the Black Information Network, an early electronic mailing list and online resource connecting Black technologists, journalists, and activists."],
[5, 3, 1970, "Essence magazine published its debut issue, changing the landscape of fashion and lifestyle media by catering directly to upscale African American women."],
[5, 4, 1961, "The \"Freedom Rides\" began, as civil rights activists boarded interstate buses in Washington, D.C., to challenge segregated facilities in the American South."],
[5, 4, 2026, "Beyoncé and Venus Williams co-chaired the Met Gala."],
[5, 5, 2025, "The Costume Institute at the Metropolitan Museum of Art hosted its annual gala focused on Black dandyism and identity, marking the first time in Met Gala history that the central theme exclusively honored Black fashion design and culture."],
[5, 6, 2013, "Jason Collins became the first active openly gay athlete in the four major North American professional sports leagues."],
[5, 6, 2026, "Kwanza Jones becomes MLB’s first Black woman majority owner with $3.9 billion Padres deal."],
[5, 7, 2026, "Olivia Connie-Perkins becomes the first person at her school to get accepted into an Ivy League college (Brown University)."],
[5, 10, 1930, "The National Pan-Hellenic Council (NPHC), the collective organization of the \"Divine Nine\" historically Black fraternities and sororities, was formed."],
[5, 17, 1875, "​Oliver Lewis ,the African American jockey who rode the colt Aristides, won the first Kentucky Derby."],
[5, 18, 1896, "Supreme Court ruling in Plessy v. Ferguson established the legal doctrine that state-mandated segregation of races was constitutional, provided that the separate facilities were equal."],
[5, 21, 1972, "The legendary Notorious B.I.G. (born Christopher Wallace) was born in Brooklyn."],
[5, 21, 2022, "Simone Leigh Opens Historic U.S. Pavilion: Simone Leigh became the first Black woman to officially represent the United States at the Venice Biennale, winning a Golden Lion for her monumental bronze sculptures."],
[5, 22, 2019, "Yemi Kolawole became the first Black woman to graduate from Duke University with a degree in biophysics."],
[5, 24, 1950, "Nat 'Sweetwater' Clifton signed with the New York Knicks, becoming the first Black player to sign a contract and also play in the National Basketball Association."],
[5, 27, 2026, "The Brandon Blackwood x Olandria collaboration launches including a viral, limited-edition handbag and accessory collection created in partnership with reality TV personality Olandria Carthen."],
[5, 29, 1901, "Granville T. Woods patents overhead conducting system for the electric railway."],
[5, 30, 2000, "Panama officially established Día de la Etnia Negra Nacional (National Black Ethnicity Day) by law."],
[6, 1, 1968, "Conductor Henry Lewis became the first Black musical director of a major American symphony orchestra, taking the helm of the New Jersey Symphony."],
[6, 4, 1972, "Angela Davis was acquitted of all murder, kidnapping, and conspiracy charges, marking a historic victory for Black liberation and political resistance."],
[6, 7, 2013, "Kaytranada hosts a Montreal Boiler Room set featuring a performance from Shay Lia."],
[6, 7, 2014, "The TV show Power, co-created and executive produced by Curtis \"50 Cent\" Jackson, officially premiered on the Starz network."],
[6, 7, 2026, "WNBA star Brittney Sykes, made league history by scoring 221 points in the franchise’s first 11 games, the most ever by a player on a WNBA expansion team."],
[6, 13, 2026, "Jalen Brunson scored 45 points in the Knicks' championship-clinching game, setting a franchise record for points in a title-clinching victory."],
[6, 15, 1921, "Pilot Bessie Coleman became the first Black woman to receive a pilot's license."],
[6, 19, 1995, "Founded by David Ellington, NetNoir debuted as \"the first Black online and multimedia service\", cultivating Black culture, chat, and content first on AOL and later on the World Wide Web."],
[6, 19, 2026, "The Obama Presidential Center opens to the public."],
[6, 19, 1865, "Union troops arrived in Galveston, Texas, announcing the end of slavery and inspiring what is now celebrated as Juneteenth."],
[6, 20, 2013, "KESH launched her limited-edition collection with American Apparel, defining a cultural moment at the intersection of independent art, streetwear, and mainstream fashion."],
[6, 21, 2012, "Dom Kennedy Released His Sixth Mixtape ‘Yellow Album’."],
[6, 21, 2014, "The wildly popular phrase \"on fleek\" went viral after Vine creator Peaches Monroee uploaded her iconic six-second video \"Eyebrows on Fleek\"."],
[6, 21, 2025, "Content creator Juhm popularized the phrase \"body matcha\" on TikTok."],
[6, 22, 1947, "Octavia E. Butler was born in Pasadena california, becoming the first science fiction writer to receive a MacArthur “Genius” Grant and one of the most influential Black speculative fiction authors in history."],
[6, 22, 2026, "Earthsignchels (Chelsea Clark) curated the first-ever set design in COLORS history for her performance of “Daddy Died."],
[6, 23, 2026, "Daniel Cressy became the first person in Louisiana reported to be functionally cured of sickle cell disease using gene-editing therapy at 23."],
[6, 26, 1975, "Samuel Blanton Rosser becomes first African American certified in pediatric surgery."],
[6, 28, 2026, "Kendrick Lamar won Best Male Hip Hop Artist for a record ninth time at the BET Awards."],
[6, 28, 2026, "Ms. Lauryn Hill received the inaugural Living Legend Icon Award at the BET Awards."],
[7, 3, 2019, "California became the first state to sign the CROWN Act into law, making it illegal to discriminate against Black people for how they wear their hair."],
[7, 4, 1881, "Booker T. Washington opened the Tuskegee Normal School for Colored Teachers, the institution that later became Tuskegee University."],
[7, 6, 1957, "Althea Gibson won the women's singles title at Wimbledon, becoming the first African American tennis player to win the prestigious championship."],
[7, 8, 2001, "Venus became the first woman to win consecutive Wimbledon Championships since 1995-96 and the first Black woman to win Wimbledon since back-to-back winner Althea Gibson, 1957-1958."],
[7, 11, 2026, "Night two of Jay-Z's Yankee Stadium residency sold 45,832 tickets, breaking the all-time record for the most tickets ever sold for a single concert at the venue."],
[7, 12, 1949, "Inventor extraordinaire Frederick McKinley Jones patents the air conditioning unit (Patent No. 2475841)."],
[7, 13, 2013, "Activist Alicia Garza posted a message on Facebook containing the phrase \"Black lives matter\" after the acquittal of George Zimmerman."],
[7, 19, 1977, "Janelle Penny Commissiong-Chow becomes the first Black Miss Universe in Santo Domingo, Dominican Republic, breaking a major racial barrier as the first Black woman to win the historic title."],
[7, 21, 2026, "Keke Palmer interviewed Oprah Winfrey on an episode of Baby, This Is Keke Palmer."],
[8, 1, 1966, "Marie Van Brittan Brown and Albert Brown filed the patent application, which they eventually received, for their pioneering home security system, laying the foundation for modern residential security technology."],
[8, 7, 1948, "Alice Coachman becomes the first Black woman from any country to win an Olympic gold medal."],
[8, 8, 1988, "Naomi Campbell became the first Black model to appear on the cover of French Vogue, a breakthrough secured with backing from designer Yves Saint Laurent."],
[8, 9, 1936, "Track and field star Jesse Owens won his fourth gold medal at the Berlin Summer Olympics."],
[8, 10, 1920, "Mamie Smith recorded \"Crazy Blues,\" the first commercially successful blues recording by a Black singer, launching the classic blues recording era."],
[8, 11, 2026, "Erykah Badu and Ms. Lauryn Hill posed for their first-ever joint editorial portrait for Outlander Magazine."],
[8, 14, 2018, "Beyoncé appeared on the cover of Vogue's September 2018 issue, photographed by Tyler Mitchell, who became the first Black photographer to shoot the cover of American Vogue."],
[8, 16, 2020, "Lovecraft Country, a horror-drama television series that blends the cosmic, supernatural monsters of H.P. Lovecraft with the real-world terrors of Jim Crow America, premiered."],
[8, 20, 2016, "Frank Ocean released Blonde, his first independently released studio album, just one day after fulfilling his contract with Def Jam. The album debuted at No. 1 on the Billboard 200."],
[8, 21, 1791, "The Haitian Revolution begins and this revolt eventually led to the founding of Haiti, the world's first free Black republic."],
[8, 25, 1961, "Motown released its first number-one Billboard hit, \"Please Mr. Postman\" by The Marvelettes."],
[8, 30, 1967, "Thurgood Marshall was confirmed as the first Black Justice of the United States Supreme Court."],
[8, 30, 1983, "Guion Bluford becomes the first Black American to travel into space. NASA identifies STS-8's Aug. 30 launch as the milestone."],
[9, 1, 1773, "Phillis Wheatley's historic collection, \"Poems on Various Subjects, Religious and Moral\", was published in London, making her the first African American to publish a book of poetry."],
[9, 1, 1999, "BlackPlanet officially launched, becoming one of the earliest and most influential online communities created for Black users years before MySpace and Facebook."],
[9, 6, 2016, "The critically acclaimed FX comedy-drama series \"Atlanta\", created by and starring Donald Glover, premiered."],
[9, 9, 1915, "Carter G. Woodson founded the Association for the Study of Negro Life and History (ASNLH), the organization that later established Negro History Week and inspired today's Black History Month."],
[9, 9, 1968, "Arthur Ashe Jr. won the U.S. Open singles title, becoming the first Black man to win the tournament and the first Black player to win a Grand Slam men's singles title in the open era."],
[9, 15, 2017, "Michelle De Leon founded World Afro Day to celebrate Afro-textured hair and challenge discrimination against natural hairstyles."],
[9, 17, 1968, "Diahann Carroll became the first Black woman to star in a network television series (Julia) in a non-stereotypical lead role, portraying a widowed nurse and mother."],
[9, 17, 2025, "Amy Sherald becomes the first living painter in 50 years to appear solo on the cover of TIME, becoming the inaugural cover star of TIME100 Art, the magazine's first-ever list celebrating the most influential figures in the art world."],
[9, 17, 2025, "Jaden Smith becomes Christian Louboutin’s first Men’s Creative Director,."],
[9, 19, 1989, "Gordon Parks's landmark film \"The Learning Tree\" was selected for the inaugural National Film Registry by the Library of Congress."],
[9, 24, 1987, "A Different World premieres chronicling life at the fictional historically Black Hillman College."],
[9, 30, 2016, "Solange Releases a Seat at the Table (10 Year Anniversary)."],
[10, 1, 1990, "Entrepreneur and legal scholar Kamal Al-Mansour launches AfroLink Software, creating specialized databases and software showcasing African and African-American history."],
[10, 4, 2021, "Bubba Wallace made history as the first Black driver to win a NASCAR Cup Series race since 1963."],
[10, 7, 2008, "Season 1 of The Real Housewives of Atlanta premiered on Bravo, starring NeNe Leakes, Shereé Whitfield, Kim Zolciak, DeShawn Snow, and Lisa Wu-Hartwell."],
[10, 11, 1887, "Inventor and businessman Alexander Miles received U.S. Patent No. 371,207 for an innovative mechanism that improved automatic elevator door functioning that significantly increased passenger safety."],
[10, 11, 2026, "Jamaican dancehall star Popcaan (Andrae Sutherland) secured a U.S. visa, opening the door to American performances and touring."],
[10, 13, 1914, "Inventor Garrett T. Morgan was officially granted U.S. Patent No. 1,113,675 for his \"Safety Hood and Smoke Protector,\" an early prototype of the modern gas mask. Driven by a desire to protect firefighters from deadly smoke inhalation, Morgan's brilliance saved countless lives and reshaped industrial and military safety."],
[10, 13, 2019, "Simone Biles made history as the most decorated gymnast of all time, winning her 5th consecutive all-around world gymnastic title and her 25th world medal."],
[10, 13, 2026, "Druski reportedly set to host Saturday Night Live on Nov 7, becoming the first digital content creator to host the show."],
[10, 16, 1995, "Nation of Islam leader Louis Farrakhan led the historic Million Man March on the National Mall in Washington, D.C. The massive peaceful gathering brought hundreds of thousands of Black men to Washington, D.C., for a day focused on personal responsibility, family, civic engagement, and community empowerment."],
[10, 21, 1979, "Lois Alexander Lane established the Black Fashion Museum in Harlem, which later relocated to Washington, D.C., before its collection was permanently acquired by the Smithsonian."],
[10, 21, 2025, "Grace Wales Bonner was appointed Creative Director of Hermès Menswear, becoming the first woman of Black heritage to lead a major luxury fashion house."],
[10, 22, 1999, "Phoenix Rising became The Temptations' first album to earn platinum certification from the RIAA."],
[10, 24, 1970, "\"I'll Be There\" by The Jackson 5 remained at No. 1 on the Billboard Hot 100 during its historic five-week run."],
[10, 28, 2024, "Tyler, The Creator released his eighth studio album, CHROMAKOPIA, which debuted at No. 1 on the U.S. Billboard 200."],
[11, 1, 1945, "John H. Johnson published the first issue of Ebony magazine, launching what would become one of the most influential Black-owned publications in the United States."],
[11, 2, 1930, "Haile Selassie I was crowned Emperor of Ethiopia in a ceremony that later inspired the Rastafari movement in Jamaica."],
[11, 3, 2021, "\"The Harder They Fall\" is released on Netflix. This stylish Western featured an all-star Black cast including Jonathan Majors, Idris Elba, and Regina King and co-produced by Shawn Carter."],
[11, 6, 2017, "Telfar Clemens wins the prestigious CFDA/Vogue Fashion Fund Award, securing $400,000 in funding and crucial industry mentorship to expand production."],
[11, 8, 2025, "OutKast was inducted into the Rock & Roll Hall of Fame."],
[11, 11, 2022, "Marvel Studios released Black Panther: Wakanda Forever in U.S. theaters which honored Chadwick Boseman's legacy and centered an epic on African and Indigenous-Mesoamerican fictional cultures with a predominantly Black cast."],
[11, 15, 1898, "Lyda Newman received a U.S. patent for her revolutionary hairbrush design. She was only the third Black woman to ever receive a patent. Her brush featured synthetic bristles, an air chamber for quick drying, and a detachable compartment for effortless cleaning, specifically engineered to better manage and detangle textured hair."],
[11, 20, 1971, "Isaac Hayes hit No. 1 on the Billboard Hot 100 with the \"Theme from Shaft\". He later became the first Black recipient of an Academy Award in a non-acting category for the song."],
[11, 24, 2021, "Nigerian medical student and illustrator Chidiebere Ibe went viral after sharing a medical illustration depicting a Black fetus in utero, drawing global attention to the lack of racial representation in medical education."],
[11, 30, 2021, "Rihanna is named National Hero of Barbados. Prime Minister Mia Mottley conferred the prestigious title ,which includes the honorific \"The Right Excellent\", during the country's historic transition to an independent republic in Bridgetown."],
[12, 3, 2015, "NBC aired The Wiz Live!, a televised musical featuring an all-Black principal cast that reintroduced a classic work of Black musical theater to a new generation."],
[12, 5, 2017, "LubainaHimid became the first Black woman to win the Turner Prize, the most prestigious award in Contemporary Art."],
[12, 6, 1849, "Harriet Tubman escaped from slavery in Dorchester County, Maryland, traveling roughly 90 miles north to Philadelphia, Pennsylvania, using the Underground Railroad to secure her own freedom before returning multiple times to rescue her family."],
[12, 7, 2021, "Abbott Elementary debuted with a special preview on ABC ahead of its regular series premiere in January."],
[12, 8, 2019, "Tunzi became the first Black South African woman to win Miss Universe, and her win became especially culturally significant because she competed wearing her natural short hair."],
[12, 10, 2019, "The popular digital and educational archive platform \"Black Dance History\" was launched on Instagram to document and preserve the roots and lineages of Black vernacular and concert dance."],
[12, 11, 2009, "Disney's Princess and The Frog opens nationwide, introducing Tiana, its first Black princess and first Black female lead in a Disney animated feature."],
[12, 12, 2006, "Young Jeezy released his chart-topping album Thug Motivation 102: The Inspiration."],
[12, 13, 1996, "\"The Preacher's Wife\" starring the iconic duo Denzel Washington and Whitney Houston premiered."],
[12, 15, 2000, "Eartha Kitt became the first Black woman to voice a lead Disney villain, breaking industry glass ceilings with her performance in The Emperor’s New Groove. Her \"diva-eccentric\" energy was so transformative that animators frequently rewrote the script and scenes just to keep pace with her brilliant improvisations and creative agency."],
[12, 17, 2025, "Mickalene Thomas became the first African American artist honored with a major solo exhibition at Paris’s Grand Palais."],
[12, 21, 2020, "The satirical \"Negro Solstice\" meme gained widespread popularity on Black Twitter, humorously imagining that Black people gained supernatural abilities on the winter solstice."],
[12, 22, 1995, "\"Waiting to Exhale\" directed by Forest Whitaker and starring Whitney Houston and Angela Bassett, premiered in theaters. It became a cultural touchstone celebrating Black women's humanity, friendship, and resilience."],
[12, 26, 1966, "Dr. Maulana Karenga introduced Kwanzaa, a week-long celebration honoring African heritage in African-American culture. Observed from Dec. 26 to Jan. 1, Kwanzaa revolves around seven core principles (the Nguzo Saba): Umoja, Kujichagulia, Ujima, Ujamaa, Nia, Kuumba, and Imani."]
];
/* the whole archive: every edition's dates */
const ARCHIVE=M27.concat(M);
/* ---- which of the four standards (units of time) a moment is measured in ---- */
const UNITS={Art:"#E0463C",Innovation:"#8FB8F0",Culture:"#3BA36E",Joy:"#E6B87B"};
const unitOf=e=>{
  const t=e[3];
  if(/\bborn\b|birth|celebrat|holiday|independence|juneteenth|graduat|acquitted|crowned|national hero|reunion|joint editorial|pop-up/i.test(t))return"Joy";
  if(/\bwins?\b|\bwon\b|gold medal|champion|medal|title|award|oscar|grammy|emmy|hall of fame|induct|record for|record-breaking|breaking the|most decorated|scor(ed|ing)|marathon|sold .*tickets|home run|miss (universe|america)|\bbeats\b|perfect 10|world record/i.test(t))return"Joy";
  if(/creative director|artistic director|appointed|named .{0,30}director/i.test(t))return"Innovation";
  if(/premiere|sitcom|series|\btv\b|televis|aired|episode|meme|viral|phrase|feud|internet|red.carpet|fashion|stylist|\bstyle|headline|coachella|gala|\bhair|crown act|tiktok|vine|instagram|twitter|facebook|\bchart|tops the|billionaire|cover of|magazine|newspaper|march\b|marchers|boycott|freedom rides|dance|slang|kwanzaa/i.test(t))return"Culture";
  if(/paint|artist|exhibit|museum|gallery|album|mixtape|song|record(ed|ing)|\bsingle\b|poem|poet|novel|\bbook\b|author|photograph|opera|theat|stage play|film|movie|musical director|orchestra|conductor|sculpt|set design|boiler room|blues|billboard|releas|pavilion|portrait|starring/i.test(t))return"Art";
  if(/patent|invent|found(ed|s|er|ing)?\b|launch|establish|charter|company|software|network|online|digital|bank|\bceo\b|owner|entrepreneur|space|nasa|scien|cured|gene|surg|engineer|technolog|platform|business|college|university|school|law\b|senat|congress|governor|presiden|justice|admiral|elected|appointed|creative director|amendment|supreme court|ruling|ordained|pilot|explorer|directory|ivy league|degree|sworn|signed|first black/i.test(t))return"Innovation";
  return"Culture";
};


/* Paste your Formspree endpoint here, e.g. "https://formspree.io/f/abcdwxyz" */
const FORM_ENDPOINT="https://formspree.io/f/mrppaaba";
/* ---- birthday card emails: Mailchimp ----
   Paste the "action" link from your Black Standard Time audience's embedded signup form here
   (Audience > Signup forms > Embedded forms, the URL in <form action="...">), and the tag's ID.
   Until it's filled in, sign-ups go to the Formspree inbox instead so no lead is lost. */
const MAILCHIMP={action:"",tagId:""};
function joinList(fields){
  if(!MAILCHIMP.action){
    return fetch(FORM_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},
      body:JSON.stringify(Object.assign({type:"BST birthday card",_subject:"New birthday card sign-up"},fields))})
      .then(r=>{if(!r.ok)throw new Error("That didn’t go through. Try again, or just download it below.")});
  }
  return new Promise((ok,no)=>{
    const cb="mc"+Date.now(),q=new URLSearchParams(fields);if(MAILCHIMP.tagId)q.set("tags",MAILCHIMP.tagId);q.set("c",cb);
    const s=document.createElement("script"),t=setTimeout(()=>{cleanup();no(new Error("That didn’t go through. Try again, or just download it below."))},12000);
    const cleanup=()=>{clearTimeout(t);delete window[cb];s.remove()};
    window[cb]=r=>{cleanup();
      if(r&&r.result==="success")ok();
      else if(r&&/already subscribed/i.test(r.msg||""))ok();
      else no(new Error(((r&&r.msg)||"Something went wrong.").replace(/<[^>]*>/g,"").replace(/^\d+ - /,"")))};
    s.src=MAILCHIMP.action.replace("/post?","/post-json?")+"&"+q;document.head.appendChild(s);
  });
}
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
/* ---- hero tile ---- */
const heroPicks=[[5,13],[1,20],[3,25],[7,5],[8,11],[9,12],[11,4],[2,16],[10,9],[12,11]].map(([m,d])=>M.find(e=>e[0]===m&&e[1]===d)).filter(Boolean);
let hi=0;
function showTile(e){
  document.getElementById("tileMonth").textContent=MONTHS[e[0]-1].toUpperCase();
  document.getElementById("tileDay").textContent=e[1];
  document.getElementById("tileText").textContent=e[3];
  document.getElementById("tileYear").textContent=e[2];
}
if(!reduce&&document.getElementById("tileBody")&&!document.querySelector(".story")){
  const body=document.getElementById("tileBody");
  setInterval(()=>{
    if(document.hidden)return;
    body.classList.add("out");
    setTimeout(()=>{hi=(hi+1)%heroPicks.length;showTile(heroPicks[hi]);body.classList.remove("out")},350);
  },5000);
}

if(document.getElementById("days")){
/* ---- calendar: 2027 first, 2026 one tap away ---- */
const tabs=document.getElementById("tabs"),days=document.getElementById("days"),yrs=document.getElementById("yrs");
let CUR=M27,curM=1;
function renderMonth(m){
  curM=m;
  [...tabs.children].forEach(b=>b.setAttribute("aria-selected",String(+b.dataset.m===m)));
  days.innerHTML="";
  CUR.filter(e=>e[0]===m).forEach(e=>{
    const li=document.createElement("li");
    li.innerHTML='<span class="n"></span><div><span class="y"></span><p></p></div>';
    li.querySelector(".n").textContent=String(e[1]).padStart(2,"0");
    li.querySelector(".y").textContent=e[2];
    li.querySelector("p").textContent=e[3];
    days.appendChild(li);
  });
}
for(let m=1;m<=12;m++){
  const b=document.createElement("button");
  b.className="tab";b.type="button";b.role="tab";b.dataset.m=m;
  b.textContent=MONTHS[m-1].slice(0,3).toUpperCase();
  b.onclick=()=>renderMonth(m);
  tabs.appendChild(b);
}
if(yrs)yrs.querySelectorAll("button").forEach(b=>b.onclick=()=>{
  CUR=b.dataset.y==="2026"?M:M27;
  yrs.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));
  const k=document.getElementById("calKick");if(k)k.textContent="Inside the "+b.dataset.y+" Archive";
  const c=document.getElementById("calCount");if(c)c.textContent=CUR.length+" dates";
  renderMonth(curM);
});
renderMonth(1);
/* editions.html#dates-2026 / #dates-2027 open that year's dates */
const pickYear=()=>{const m=location.hash.match(/dates-(2026|2027)/);if(!m||!yrs)return;
  const b=yrs.querySelector('[data-y="'+m[1]+'"]');if(b)b.click();
  const cal=document.getElementById("calendar");if(cal)cal.scrollIntoView();};
pickYear();addEventListener("hashchange",pickYear);

}
if(document.getElementById("form")){
/* ---- form ---- */
const sel=document.getElementById("month");
MONTHS.forEach((n,i)=>{const o=document.createElement("option");o.value=i+1;o.textContent=n;sel.appendChild(o)});
const form=document.getElementById("form"),err=document.getElementById("err"),go=document.getElementById("go");
const done=document.getElementById("done"),fallback=document.getElementById("fallback");

function val(id){return document.getElementById(id).value.trim()}
function validate(){
  if(!val("title"))return["title","Add a short description of the moment."];
  const m=+val("month"),d=+val("day"),y=+val("year");
  if(!m)return["month","Choose the month it happened."];
  if(!(d>=1&&d<=31))return["day","Enter the day as a number from 1 to 31."];
  if(!(y>=1000&&y<=new Date().getFullYear()))return["year","Enter a four-digit year that has already happened."];
  const s=val("source");
  if(!/^https?:\/\/\S+\.\S+/.test(s))return["source","Add a link that starts with https:// so we can check the date."];
  if(!val("name"))return["name","Add your name so we can credit you."];
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val("email")))return["email","Add an email address so we can reach you if your moment is chosen."];
  if(!val("handle"))return["handle","Add your handle so we can credit you."];
  if(!document.getElementById("lensOk").checked)return["lensOk","Confirm the moment fits the lens and that you've checked the date."];
  return null;
}
function entry(){
  return{title:val("title"),month:+val("month"),day:+val("day"),year:+val("year"),
    category:val("category"),source:val("source"),why:val("why"),name:val("name"),email:val("email"),handle:val("handle")};
}
function asText(e){
  return `BLACK STANDARD TIME SUBMISSION\n${MONTHS[e.month-1]} ${e.day}, ${e.year}\n${e.title}\nCategory: ${e.category}\nSource: ${e.source}\n${e.why?("Why: "+e.why+"\n"):""}From: ${e.name} (${e.handle})\nEmail: ${e.email}`;
}
function showDone(e,saved){
  form.hidden=true;done.hidden=false;
  if(saved){
    document.getElementById("doneLabel").textContent="Received";
    document.getElementById("doneH").textContent="It's on our desk.";
    document.getElementById("doneP").textContent="Thank you. We'll fact-check it and consider it for the next edition.";
    fallback.hidden=true;
  }else{
    document.getElementById("doneLabel").textContent="One more step";
    document.getElementById("doneH").textContent="Send it our way.";
    document.getElementById("doneP").textContent="Something went wrong sending your moment. Copy it below and email it to us instead.";
    document.getElementById("copyText").textContent=asText(e);
    fallback.hidden=false;
  }
  done.scrollIntoView({behavior:reduce?"auto":"smooth",block:"start"});
}
form.addEventListener("submit",async ev=>{
  ev.preventDefault();
  const bad=validate();
  if(bad){err.textContent=bad[1];err.hidden=false;document.getElementById(bad[0]).focus();return}
  err.hidden=true;
  const e=entry();
  if(!/^https:\/\/formspree\.io\/f\//.test(FORM_ENDPOINT)){showDone(e,false);return}
  go.disabled=true;go.textContent="Sending…";
  try{
    const r=await fetch(FORM_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},
      body:JSON.stringify({...e,date:`${MONTHS[e.month-1]} ${e.day}, ${e.year}`,_replyto:e.email,_subject:`BST submission: ${e.title}`})});
    if(!r.ok)throw new Error("send failed");
    showDone(e,true);
  }catch(x){
    showDone(e,false);
  }finally{go.disabled=false;go.textContent="Submit moment"}
});
document.getElementById("again").onclick=()=>{form.reset();done.hidden=true;form.hidden=false;document.getElementById("title").focus()};
document.getElementById("copyBtn").onclick=async function(){
  const t=document.getElementById("copyText");
  try{await navigator.clipboard.writeText(t.textContent);this.textContent="Copied"}
  catch(_){const r=document.createRange();r.selectNodeContents(t);const s=getSelection();s.removeAllRanges();s.addRange(r);this.textContent="Selected. Press copy"}
};

}
if(document.getElementById("ticker")){
/* ---- ticker ---- */
(function(){
  const t=document.getElementById("ticker");
  const picks=M.filter((_,i)=>i%2===0);
  const items=picks.map(e=>{const s=document.createElement("span");s.className="ticker-item";const b=document.createElement("b");b.textContent=`${MONTHS[e[0]-1].slice(0,3).toUpperCase()} ${e[1]}, ${e[2]}`;s.appendChild(b);s.appendChild(document.createTextNode(e[3]));return s});
  items.concat(items.map(n=>n.cloneNode(true))).forEach(n=>t.appendChild(n));
  /* steady, readable speed: about 28px per second no matter how many dates */
  const SPEED=28,set=()=>{t.style.animationDuration=(t.scrollWidth/2/SPEED)+"s"};
  set();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(set);
})();

}
/* ---- artwork + calendar pages ----
   Artwork lives in /art (jan.jpg + jan-sm.jpg ...), printed calendar pages in /calendar. */
const ART=[
  {k:"jan",month:"January",title:"Donye Taylor",note:"Donye Taylor, founder of Nuclei, who launched the brand on New Year's Day 2024."},
  {k:"feb",month:"February",title:"Moonlight",note:"Moonlight wins Best Picture in 2017, the first all-Black-cast LGBTQ film to take the Academy's highest honor."},
  {k:"mar",month:"March",title:"The Six Triple Eight",note:"For Women's History Month: the Six Triple Eight, the largest group of Black servicewomen to serve overseas in World War II."},
  {k:"apr",month:"April",title:"Matthew Henson",note:"Matthew Henson, the first Black person to reach the North Pole."},
  {k:"may",month:"May",title:"Rihanna",note:"Rihanna wins the CFDA Fashion Icon Award in 2014, the first Black woman recognized for changing how the world consumes style."},
  {k:"jun",month:"June",title:"Virgil Abloh",note:"Virgil Abloh is named artistic director of Louis Vuitton menswear, the first person of African descent to lead design at the house."},
  {k:"jul",month:"July",title:"Serena Page & Kordell Beckham",note:"Serena Page and Kordell Beckham win Love Island USA Season 6, the first Black couple to do so."},
  {k:"aug",month:"August",title:"Soul Train",note:"Soul Train, the first nationally syndicated, Black-owned show dedicated to music and dance, and a global picture of Black joy."},
  {k:"sep",month:"September",title:"Issa Rae & Yvonne Orji",note:"Issa Rae and Yvonne Orji in Insecure, the HBO comedy through which Issa redefined modern Black womanhood."},
  {k:"oct",month:"October",title:"The Black Panther Party",note:"The Black Panther Party, founded by Huey P. Newton and Bobby Seale in 1966."},
  {k:"nov",month:"November",title:"Thriller",note:"Michael Jackson's Thriller, the best-selling album of all time."},
  {k:"dec",month:"December",title:"Quinta Brunson",note:"Quinta Brunson wins Best Actress in a TV Comedy at the Golden Globes for Abbott Elementary."}
];
const PRINT=[{k:"cover",title:"Cover"},{k:"intro",title:"Introduction"}].concat(ART.map(a=>({k:a.k,title:a.month+" 2026"})));

/* ---- viewer (shared) ---- */
const Viewer=(function(){
  let dlg,list=[],i=0;
  function build(){
    dlg=document.createElement("dialog");dlg.className="viewer";dlg.setAttribute("aria-label","Image viewer");
    dlg.innerHTML='<div class="v-top"><span class="label v-count"></span><button class="v-x" type="button" aria-label="Close">Close ✕</button></div>'+
      '<div class="v-body"><div class="v-imgs"></div><div class="v-cap"><p class="label v-kicker"></p><h2 class="v-title"></h2><p class="v-note"></p><p class="label v-credit"></p></div></div>'+
      '<div class="v-nav"><button type="button" class="btn ghost v-prev">← Prev</button><button type="button" class="btn ghost v-next">Next →</button></div>';
    document.body.appendChild(dlg);
    dlg.querySelector(".v-x").onclick=()=>dlg.close();
    dlg.querySelector(".v-prev").onclick=()=>go(-1);
    dlg.querySelector(".v-next").onclick=()=>go(1);
    dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
    dlg.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")go(-1);if(e.key==="ArrowRight")go(1)});
  }
  function render(){
    const it=list[i],box=dlg.querySelector(".v-imgs");box.innerHTML="";
    it.imgs.forEach(m=>{const f=document.createElement("figure");const im=new Image();im.src=m.src;im.alt=m.alt;f.appendChild(im);
      if(m.label){const c=document.createElement("figcaption");c.className="label";c.textContent=m.label;f.appendChild(c)}box.appendChild(f)});
    box.classList.toggle("two",it.imgs.length>1);
    dlg.querySelector(".v-kicker").textContent=it.kicker||"";
    dlg.querySelector(".v-title").textContent=it.title;
    dlg.querySelector(".v-note").textContent=it.note||"";
    dlg.querySelector(".v-credit").textContent=it.credit||"";
    dlg.querySelector(".v-count").textContent=(i+1)+" / "+list.length;
  }
  function go(d){i=(i+d+list.length)%list.length;render()}
  return {open(l,n){if(!dlg)build();list=l;i=n;render();if(!dlg.open)dlg.showModal()}};
})();

function artItem(a){return {kicker:a.month+" · Black Standard Time 2026",title:a.title,note:a.note,credit:"Artwork by Fritz von Eric",
  imgs:[{src:"art/"+a.k+".jpg",alt:a.title+", artwork for "+a.month+" by Fritz von Eric",label:"The artwork"},
        {src:"calendar/"+a.k+".jpg",alt:"The "+a.month+" 2026 page of the printed calendar",label:"The calendar page"}]}}

if(document.getElementById("artGrid")){
(function(){
  const g=document.getElementById("artGrid"),items=ART.map(artItem);
  ART.forEach((a,n)=>{
    const f=document.createElement("figure");f.className="art";f.id=a.k;
    const b=document.createElement("button");b.type="button";b.className="art-frame";b.setAttribute("aria-label","Open "+a.month+": "+a.title);
    const img=new Image();img.alt=a.title+", artwork for "+a.month+" by Fritz von Eric";img.loading="lazy";img.src="art/"+a.k+"-sm.jpg";
    b.appendChild(img);b.onclick=()=>Viewer.open(items,n);
    const cap=document.createElement("figcaption");
    cap.innerHTML='<span class="row"><b></b><span class="label"></span></span><span class="t"></span>';
    cap.querySelector("b").textContent=a.title;cap.querySelector(".label").textContent=a.month;cap.querySelector(".t").textContent=a.note;
    f.appendChild(b);f.appendChild(cap);g.appendChild(f);
  });
  const h=location.hash.slice(1),n=ART.findIndex(a=>a.k===h);
  if(n>-1)setTimeout(()=>Viewer.open(items,n),300);
})();
}
if(document.getElementById("printGrid")){
(function(){
  const g=document.getElementById("printGrid");
  const items=PRINT.map(p=>({kicker:"The printed calendar · 2026",title:p.title,imgs:[{src:"calendar/"+p.k+".jpg",alt:p.title+" page of the 2026 Black Standard Time calendar"}]}));
  PRINT.forEach((p,n)=>{
    const b=document.createElement("button");b.type="button";b.className="pg";b.setAttribute("aria-label","Open "+p.title);
    const img=new Image();img.loading="lazy";img.src="calendar/"+p.k+"-sm.jpg";img.alt=p.title+" page of the 2026 calendar";
    const c=document.createElement("span");c.className="label";c.textContent=p.title;
    b.appendChild(img);b.appendChild(c);b.onclick=()=>Viewer.open(items,n);g.appendChild(b);
  });
})();
}
if(document.getElementById("artStrip")){
(function(){
  const s=document.getElementById("artStrip");
  ART.forEach(a=>{const l=document.createElement("a");l.href="art.html#"+a.k;l.className="strip-item";
    const img=new Image();img.loading="lazy";img.src="art/"+a.k+"-sm.jpg";img.alt=a.title+", artwork for "+a.month;
    const c=document.createElement("span");c.className="label";c.textContent=a.month.slice(0,3)+" · "+a.title;
    l.appendChild(img);l.appendChild(c);s.appendChild(l)});
})();
}
if(document.getElementById("wlForm")){
/* ---- waitlist ---- */
document.getElementById("wlForm").addEventListener("submit",async ev=>{
  ev.preventDefault();
  const msg=document.getElementById("wlMsg"),go=document.getElementById("wlGo");
  const email=document.getElementById("wlEmail").value.trim(),name=document.getElementById("wlName").value.trim();
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){msg.textContent="Enter an email address so we can reach you.";document.getElementById("wlEmail").focus();return}
  go.disabled=true;go.textContent="Joining…";
  try{
    const r=await fetch(FORM_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},
      body:JSON.stringify({type:"2027 waitlist",name,email,_replyto:email,_subject:"BST 2027 waitlist: "+(name||email)})});
    if(!r.ok)throw 0;
    msg.textContent="You're on the list. We'll email you when 2027 is ready.";
    ev.target.reset();
  }catch(_){msg.textContent="That didn't go through. Email hello@donyetaylor.com with the subject 2027 waitlist and we'll add you."}
  finally{go.disabled=false;go.textContent="Join"}
});

}

/* ======================================================
   Black Standard Time: live clock features
   ====================================================== */
const DOY=(m,d)=>{const t=[0,31,59,90,120,151,181,212,243,273,304,334];return t[m-1]+Math.min(d,m===2?28:31)};
function momentsFor(m,d){
  const exact=ARCHIVE.filter(e=>e[0]===m&&e[1]===d).filter((e,i,a)=>a.findIndex(x=>x[2]===e[2]&&x[3].slice(0,40)===e[3].slice(0,40))===i);
  if(exact.length)return {exact:true,m,d,list:exact};
  const me=DOY(m,d);let best=null,bd=999;
  ARCHIVE.forEach(e=>{let k=Math.abs(DOY(e[0],e[1])-me);k=Math.min(k,365-k);if(k<bd){bd=k;best=e}});
  return {exact:false,m:best[0],d:best[1],list:ARCHIVE.filter(e=>e[0]===best[0]&&e[1]===best[1])};
}
const MON3=m=>MONTHS[m-1].slice(0,3).toUpperCase();

/* (the live clock bar was retired in the Dec 2026 redesign) */

/* ---- clock cursor (mouse and trackpad only) ---- */
(function(){
  if(!matchMedia("(hover:hover) and (pointer:fine)").matches)return;
  const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add("has-clock");
  const el=document.createElement("div");el.className="clock-cur";el.setAttribute("aria-hidden","true");
  let ticks="";for(let i=0;i<12;i++)ticks+=`<line x1="20" y1="${i%3?4.5:3.5}" x2="20" y2="${i%3?6:7.5}" transform="rotate(${i*30} 20 20)"/>`;
  el.innerHTML=`<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="18.5"/><g class="tk">${ticks}</g><line class="h" x1="20" y1="20" x2="20" y2="11"/><line class="mi" x1="20" y1="20" x2="20" y2="7"/><line class="s" x1="20" y1="23" x2="20" y2="5"/><circle class="c" cx="20" cy="20" r="1.4"/></svg><span class="v">View</span>`;
  document.body.appendChild(el);
  const H=el.querySelector(".h"),Mi=el.querySelector(".mi"),S=el.querySelector(".s");
  let x=-100,y=-100,cx=-100,cy=-100,spin=0,mode="";
  const VIEW=".art-frame,.pg,.strip-item,.y26-pics a",TEXT="input,select,textarea,[contenteditable]";
  addEventListener("mousemove",ev=>{
    x=ev.clientX;y=ev.clientY;
    const host=document.querySelector("dialog[open]")||document.body;if(el.parentNode!==host)host.appendChild(el);
    const t=ev.target.closest?ev.target:null;
    const m=t&&t.closest(TEXT)?"off":t&&t.closest(VIEW)?"view":t&&t.closest("a,button,label,summary,[role=tab]")?"hot":"";
    if(m!==mode){el.classList.remove("off","view","hot");if(m)el.classList.add(m);mode=m}
    el.classList.add("on");
  },{passive:true});
  document.addEventListener("mouseleave",()=>el.classList.remove("on"));
  addEventListener("mousedown",()=>el.classList.add("down"));addEventListener("mouseup",()=>el.classList.remove("down"));
  (function frame(){
    const k=still?1:.28;cx+=(x-cx)*k;cy+=(y-cy)*k;
    el.style.transform=`translate(${cx}px,${cy}px)`;
    const t=new Date(),s=t.getSeconds()+t.getMilliseconds()/1000,mn=t.getMinutes()+s/60,hr=(t.getHours()%12)+mn/60;
    if(mode==="view"&&!still)spin+=14;else spin=0;
    H.setAttribute("transform",`rotate(${hr*30+spin/12} 20 20)`);
    Mi.setAttribute("transform",`rotate(${mn*6+spin} 20 20)`);
    S.setAttribute("transform",`rotate(${(still?Math.floor(s):s)*6} 20 20)`);
    requestAnimationFrame(frame);
  })();
})();

/* ---- birthday lookup + story card ---- */
if(document.getElementById("bdForm")){
/* ---- your birthday: pick a day, pick a moment, get a story card ----
   The card carries a faint @onblackstandardtime + blackstandardtime.com watermark
   in the margins, never over the painting. */
(function(){
  const mSel=document.getElementById("bdMonth"),dSel=document.getElementById("bdDay");
  mSel.innerHTML='<option value="">Month</option>'+MONTHS.map((n,i)=>`<option value="${i+1}">${n}</option>`).join("");
  const days=()=>{const m=+mSel.value||1,n=[31,29,31,30,31,30,31,31,30,31,30,31][m-1],v=dSel.value;
    dSel.innerHTML='<option value="">Day</option>'+Array.from({length:n},(_,i)=>`<option value="${i+1}">${i+1}</option>`).join("");if(v&&+v<=n)dSel.value=v};
  days();mSel.addEventListener("change",days);
  const cv=document.getElementById("bdCard"),res=document.getElementById("bdRes"),picks=document.getElementById("bdPicks");
  const K27=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"];
  let state={m:0,d:0,e:null,exact:true},blob=null,drawing=0;
  const imgCache={};
  const loadImg=src=>imgCache[src]||(imgCache[src]=new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src}));
  const wrap=(ctx,text,maxW)=>{const w=text.split(" ");const lines=[];let l="";
    w.forEach(word=>{const t=l?l+" "+word:word;if(ctx.measureText(t).width>maxW&&l){lines.push(l);l=word}else l=t});if(l)lines.push(l);return lines};
  const F='"Helvetica Neue", Helvetica, Archivo, Arial, sans-serif';
  /* faint watermark, in the margin under everything: handle left, website right */
  const foot=(ctx,W,H,P)=>{
    ctx.globalAlpha=.42;ctx.fillStyle="#fff";ctx.font=`500 26px ${F}`;ctx.letterSpacing="3px";
    ctx.fillText("@ONBLACKSTANDARDTIME",P,H-86);
    ctx.textAlign="right";ctx.fillText("BLACKSTANDARDTIME.COM",W-P,H-86);ctx.textAlign="left";
    ctx.globalAlpha=.28;ctx.font=`500 20px ${F}`;ctx.fillText("ART: FRITZ VON ERIC",P,H-48);
    ctx.globalAlpha=1;ctx.letterSpacing="0px"};
  const UNIT_IC={
    Art:'<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 0 0 0 18c1.2 0 1.8-.8 1.8-1.7 0-1.2-1-1.6-1-2.6 0-.9.7-1.5 1.6-1.5H17a4 4 0 0 0 4-4c0-4.6-4-8.2-9-8.2z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10.5" cy="7" r="1.2"/><circle cx="15.5" cy="8" r="1.2"/></svg>',
    Innovation:'<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/></svg>',
    Culture:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 6.5a5.5 5.5 0 0 1 5.5 5.5"/></svg>',
    Joy:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/></svg>'};
  /* the reveal: the four units flick past like a departure board, then land on yours */
  let spin=0;
  const reveal=u=>{
    const w=document.getElementById("bdUnitW"),ic=document.getElementById("bdUnitIc"),box=document.getElementById("bdUnit");if(!w)return;
    const my=++spin,names=Object.keys(UNITS),land=()=>{w.textContent=u;ic.innerHTML=UNIT_IC[u];box.style.setProperty("--u",UNITS[u]);box.classList.remove("spin");box.classList.add("landed")};
    box.classList.remove("landed");
    if(reduce){land();return}
    box.classList.add("spin");let k=0;const steps=10+names.indexOf(u);
    const tick=()=>{if(my!==spin)return;if(k>=steps){land();return}
      const n=names[k%names.length];w.textContent=n;ic.innerHTML=UNIT_IC[n];box.style.setProperty("--u",UNITS[n]);k++;setTimeout(tick,60+k*9)};
    tick();
  };
  async function draw(){
    const my=++drawing;
    if(document.fonts&&document.fonts.ready)await document.fonts.ready;
    const {m,d,e,exact}=state,is27=e&&M27.includes(e);
    const art=await loadImg(is27?"art27/"+K27[m-1]+".jpg":"art/"+ART[m-1].k+".jpg");
    if(my!==drawing)return;
    paint(cv,"story",art);
  }
  /* paints the card onto canvas c, as a 9:16 story or a 4:5 post */
  function paint(c,f,art){
    const {m,d,e,exact}=state,u=e?unitOf(e):null;
    const post=f==="post",W=1080,H=post?1350:1920;
    if(c.height!==H){c.width=W;c.height=H}
        const ctx=c.getContext("2d");
    ctx.fillStyle="#000";ctx.fillRect(0,0,W,H);ctx.textBaseline="alphabetic";
    const pre=e&&!exact?`Closest moment, ${MONTHS[e[0]-1]} ${e[1]}: `:"";
    const body=e?pre+e[3]:"Pick your birthday to find your moment.";
    if(!post){
      const P=84;
      /* wordmark */
      ctx.fillStyle="#fff";ctx.font=`500 46px ${F}`;
      ctx.fillText("BLACK",P,150);ctx.fillText("STANDARD",P,198);ctx.fillText("TIME",P+90,246);
      ctx.textAlign="right";ctx.font=`500 24px ${F}`;ctx.fillStyle=u?UNITS[u]:"#9A9A9E";ctx.letterSpacing="4px";
      ctx.fillText(u?"MEASURED IN "+u.toUpperCase():"MY DAY IN BLACK HISTORY",W-P,150);ctx.letterSpacing="0px";ctx.textAlign="left";
      /* the painting */
      const S=W-P*2,iy=300;
      if(art)ctx.drawImage(art,P,iy,S,S);else{ctx.fillStyle="#111";ctx.fillRect(P,iy,S,S)}
      /* date */
      let y=iy+S+70;
      ctx.fillStyle="#fff";ctx.font=`500 44px ${F}`;ctx.fillText(MONTHS[m-1].toUpperCase(),P,y);
      ctx.font=`500 220px ${F}`;ctx.letterSpacing="-10px";ctx.fillText(String(d),P-8,y+205);ctx.letterSpacing="0px";
      if(e){ctx.textAlign="right";ctx.font=`500 44px ${F}`;ctx.fillText(String(e[2]),W-P,y+205);ctx.textAlign="left"}
      y+=245;ctx.strokeStyle="#fff";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(P,y);ctx.lineTo(W-P,y);ctx.stroke();
      ctx.font=`400 40px ${F}`;ctx.fillStyle="#fff";
      let lines=wrap(ctx,body,W-P*2);
      if(lines.length>4){lines=lines.slice(0,4);lines[3]=lines[3].replace(/\s+\S*$/,"")+"…"}
      lines.forEach((l,i)=>ctx.fillText(l,P,y+64+i*54));
      foot(ctx,W,H,P);
    }else{
      /* 4:5 post: painting on the left, the date beside it, the moment underneath */
      const P=72;
      ctx.fillStyle="#fff";ctx.font=`500 38px ${F}`;
      ctx.fillText("BLACK STANDARD TIME",P,118);
      ctx.textAlign="right";ctx.font=`500 22px ${F}`;ctx.fillStyle=u?UNITS[u]:"#9A9A9E";ctx.letterSpacing="4px";
      ctx.fillText(u?"MEASURED IN "+u.toUpperCase():"MY DAY IN BLACK HISTORY",W-P,114);ctx.letterSpacing="0px";ctx.textAlign="left";
      const S=640,iy=172;
      if(art)ctx.drawImage(art,P,iy,S,S);else{ctx.fillStyle="#111";ctx.fillRect(P,iy,S,S)}
      const cx=P+S+40,cw=W-P-cx;
      ctx.fillStyle="#fff";ctx.font=`500 36px ${F}`;ctx.fillText(MONTHS[m-1].toUpperCase(),cx,iy+34);
      let fs=210;ctx.font=`500 ${fs}px ${F}`;ctx.letterSpacing="-10px";
      while(ctx.measureText(String(d)).width>cw&&fs>120){fs-=10;ctx.font=`500 ${fs}px ${F}`}
      ctx.fillText(String(d),cx-6,iy+34+fs*.86);ctx.letterSpacing="0px";
      if(e){ctx.font=`500 36px ${F}`;ctx.fillText(String(e[2]),cx,iy+S)}
      let y=iy+S+48;ctx.strokeStyle="#fff";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(P,y);ctx.lineTo(W-P,y);ctx.stroke();
      ctx.font=`400 38px ${F}`;ctx.fillStyle="#fff";
      let lines=wrap(ctx,body,W-P*2);
      if(lines.length>4){lines=lines.slice(0,4);lines[3]=lines[3].replace(/\s+\S*$/,"")+"…"}
      lines.forEach((l,i)=>ctx.fillText(l,P,y+60+i*50));
      foot(ctx,W,H,P);
    }
  }
  function show(m,d){
    const r=momentsFor(m,d);
    state={m,d,e:r.list[0],exact:r.exact};
    document.getElementById("bdKicker").textContent=r.exact?(r.list.length>1?r.list.length+" moments on "+MONTHS[m-1]+" "+d+". Each has its own unit. Pick one for your card.":"On "+MONTHS[m-1]+" "+d):"Nothing on "+MONTHS[m-1]+" "+d+" yet. Here's the closest.";
    picks.innerHTML="";
    r.list.forEach((e,i)=>{const b=document.createElement("button");b.type="button";b.className="bd-pick";b.setAttribute("role","radio");
      b.setAttribute("aria-checked",String(i===0));b.innerHTML='<span class="y"></span><span class="t"></span>';
      b.querySelector(".y").textContent=e[2];b.querySelector(".t").textContent=e[3];
      b.onclick=()=>{picks.querySelectorAll(".bd-pick").forEach(x=>x.setAttribute("aria-checked",String(x===b)));state.e=e;draw();reveal(unitOf(e))};
      picks.appendChild(b)});
    res.hidden=false;draw();reveal(unitOf(state.e));
  }
  document.getElementById("bdForm").addEventListener("submit",ev=>{ev.preventDefault();
    const m=+mSel.value,d=+dSel.value;if(!m||!d){(m?dSel:mSel).focus();return}show(m,d)});
  document.getElementById("bdRandom").onclick=()=>{const e=ARCHIVE[(Math.random()*ARCHIVE.length)|0];mSel.value=e[0];days();dSel.value=e[1];show(e[0],e[1])};
  /* the card opens on Grace Wales Bonner's day: October 21, 2025, when Hermès named her creative director of menswear */
  state={m:10,d:21,e:null,exact:true};
  try{mSel.value="10";days();dSel.value="21"}catch(_){}
  (()=>{const r=momentsFor(state.m,state.d);state.e=r.list.find(e=>/Wales Bonner/.test(e[3]))||r.list[0];state.exact=r.exact})();
  draw();
  const fname=f=>`black-standard-time-${MONTHS[state.m-1].toLowerCase()}-${state.d}-${f}.png`;
  /* Save my card: a pop-up asks story (9:16) or post (4:5), each shown as a small preview */
  const dlg=document.getElementById("bdDlg"),blobs={};
  const canShare=b=>{try{return !!(navigator.canShare&&navigator.canShare({files:[new File([b],"bst.png",{type:"image/png"})]}))}catch(_){return false}};
  /* the card as an image link, made by /api/card, for the email */
  const SITE=/blackstandardtime\.com$/.test(location.hostname)?location.origin:"https://blackstandardtime.com";
  const cardURL=f=>{const e=state.e;if(!e)return"";const q=new URLSearchParams({m:state.m,d:state.d,y:e[2],u:unitOf(e),f,e:M27.includes(e)?"2027":"2026",t:e[3]});return SITE+"/api/card?"+q};
  const vEmail=document.getElementById("bdVEmail"),vPick=document.getElementById("bdVPick");
  const toPick=(sent)=>{vEmail.hidden=true;vPick.hidden=false;
    document.getElementById("bdPickK").textContent=sent?"Check your inbox":"Save my card";
    document.getElementById("bdPickH").textContent=sent?"It’s on the way. Want it now too?":"Story or post?"};
  document.getElementById("bdSave").addEventListener("click",async()=>{
    const art=await loadImg(state.e&&M27.includes(state.e)?"art27/"+K27[state.m-1]+".jpg":"art/"+ART[state.m-1].k+".jpg");
    for(const f of ["story","post"]){const c=document.getElementById("bdPv_"+f);paint(c,f,art);blobs[f]=await new Promise(r=>c.toBlob(r,"image/png"))}
    vEmail.hidden=false;vPick.hidden=true;document.getElementById("bdEmMsg").textContent="";
    if(dlg.showModal)dlg.showModal();else dlg.setAttribute("open","");
  });
  document.getElementById("bdSkip").onclick=()=>toPick(false);
  document.getElementById("bdEm").addEventListener("submit",async ev=>{
    ev.preventDefault();
    const inp=document.getElementById("bdEmail"),msg=document.getElementById("bdEmMsg"),go=document.getElementById("bdEmGo"),email=inp.value.trim();
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){msg.textContent="Check your email address.";inp.focus();return}
    const e=state.e;
    const fields={EMAIL:email,BDATE:MONTHS[state.m-1]+" "+state.d,UNIT:e?unitOf(e):"",MOMENT:e?(e[3].length>250?e[3].slice(0,247)+"…":e[3]):"",MYEAR:e?String(e[2]):"",STORYURL:cardURL("story"),POSTURL:cardURL("post")};
    go.disabled=true;go.textContent="Sending…";
    try{await joinList(fields);toPick(true)}
    catch(err){msg.textContent=err&&err.message?err.message:"That didn’t go through. Try again, or just download it below."}
    finally{go.disabled=false;go.textContent="Email me my card"}
  });
  dlg.querySelectorAll("[data-f]").forEach(btn=>btn.addEventListener("click",async()=>{
    const f=btn.dataset.f,b=blobs[f];if(!b)return;
    if(canShare(b)){try{await navigator.share({files:[new File([b],fname(f),{type:"image/png"})],title:"My day in Black history",text:"@onblackstandardtime blackstandardtime.com"});dlg.close();return}catch(_){}}
    const u=URL.createObjectURL(b),a=document.createElement("a");a.href=u;a.download=fname(f);document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);
    dlg.close();
  }));
  document.getElementById("bdDlgX").onclick=()=>dlg.close();
  dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
})();
}

/* ---- community posts ----
   To add a post, paste its link into this list. TikTok and Instagram Reels both work.
   Example: {url:"https://www.tiktok.com/@name/video/7400000000000000000", handle:"@name", note:"Unboxing the 2026 calendar"} */
const COMMUNITY=[
  {url:"https://www.tiktok.com/@denisefwd/video/7605435319109864717",handle:"@denisefwd",note:"",thumb:"community/7605435319109864717.jpg"},
  {url:"https://www.tiktok.com/@sadesshakur/video/7608311559097486623",handle:"@sadesshakur",note:"",thumb:"community/7608311559097486623.jpg"},
  {url:"https://www.tiktok.com/@paige_mariah/video/7609841455397424414",handle:"@paige_mariah",note:"",thumb:"community/7609841455397424414.jpg"},
  {url:"https://www.tiktok.com/@thesunherself/video/7607944176088435999",handle:"@thesunherself",note:"",thumb:"community/7607944176088435999.jpg"},
  {url:"https://www.tiktok.com/@tarontoyou/video/7688352373483392286",handle:"@tarontoyou",note:"",thumb:"community/7688352373483392286.jpg"},
  {url:"https://www.tiktok.com/@taliacadet/video/7605306571039542558",handle:"@taliacadet",note:"",thumb:"community/7605306571039542558.jpg"},
  {url:"https://www.tiktok.com/@donye.taylor/video/7614366110393044237",handle:"@donye.taylor",note:"",thumb:"community/7614366110393044237.jpg"},
  {url:"https://www.tiktok.com/@_lexialize/video/7611668049925590302",handle:"@_lexialize",note:"",thumb:"community/7611668049925590302.jpg"}
];
if(document.getElementById("commRow")){
(function(){
  const row=document.getElementById("commRow");
  function setThumb(b,src){
    const im=new Image();im.alt="";im.className="post-thumb";im.referrerPolicy="no-referrer";
    im.onload=()=>{b.insertBefore(im,b.firstChild);b.classList.add("has-thumb")};im.src=src;
  }
  /* cover images and captions come from TikTok's public oEmbed, loaded in the visitor's browser */
  function loadPreviews(){
    row.querySelectorAll(".post-frame[data-url]").forEach(b=>{
      const u=b.dataset.url;if(!/tiktok\.com/.test(u)||b.classList.contains("has-thumb")||b.dataset.thumb)return;
      fetch("https://www.tiktok.com/oembed?url="+encodeURIComponent(u)).then(r=>r.ok?r.json():null).then(d=>{
        if(!d)return;
        if(d.thumbnail_url)setThumb(b,d.thumbnail_url);
        const cap=b.parentNode&&b.parentNode.querySelector('figcaption span[data-auto]');
        if(cap&&d.title){let t=d.title.replace(/\s*#\S+/g,"").trim();if(t.length>90)t=t.slice(0,88).replace(/\s+\S*$/,"")+"…";cap.textContent=t}
      }).catch(()=>{});
    });
  }
  function parse(u){
    let m=u.match(/tiktok\.com\/.*\/video\/(\d+)/);if(m)return {src:`https://www.tiktok.com/player/v1/${m[1]}?music_info=1&description=1&rel=0&native_context_menu=0`,kind:"TikTok"};
    m=u.match(/instagram\.com\/(?:reel|reels|p)\/([\w-]+)/);if(m)return {src:`https://www.instagram.com/reel/${m[1]}/embed`,kind:"Instagram"};
    return null;
  }
  COMMUNITY.forEach((p,i)=>{
    const v=parse(p.url);if(!v)return;
    const f=document.createElement("figure");f.className="post";
    const b=document.createElement("button");b.type="button";b.className="post-frame";b.setAttribute("aria-label","Play "+v.kind+" post by "+(p.handle||"the community"));
    b.innerHTML='<span class="post-n"></span><span class="post-play" aria-hidden="true">▶</span><span class="post-h"></span><span class="label post-k"></span>';
    b.querySelector(".post-n").textContent=String(i+1).padStart(2,"0");
    b.querySelector(".post-h").textContent=p.handle||"";
    b.querySelector(".post-k").textContent="Watch on "+v.kind;
    b.dataset.url=p.url.split("?")[0];
    if(p.thumb){b.dataset.thumb="1";setThumb(b,p.thumb)}
    b.onclick=()=>{const fr=document.createElement("iframe");fr.src=v.src;fr.title=v.kind+" post by "+(p.handle||"the community");
      fr.allow="autoplay; encrypted-media; fullscreen; picture-in-picture";fr.allowFullscreen=true;fr.loading="lazy";
      const w=document.createElement("div");w.className="post-frame live";w.appendChild(fr);b.replaceWith(w)};
    const c=document.createElement("figcaption");
    c.innerHTML='<a target="_blank" rel="noopener"></a><span></span>';
    const a=c.querySelector("a");a.href=p.url;a.textContent=p.handle||("View on "+v.kind);
    c.querySelector("span").textContent=p.note||"";
    if(!p.note)c.querySelector("span").dataset.auto="1";
    f.appendChild(b);f.appendChild(c);row.appendChild(f);
  });
  /* closing card: invite people to post */
  const cta=document.createElement("a");cta.className="post post-cta";cta.href="https://www.tiktok.com/tag/blackstandardtime";cta.target="_blank";cta.rel="noopener";
  cta.innerHTML='<span class="post-frame"><span class="label">Your turn</span><span class="post-big">Post your date</span><span class="label">Tag #BlackStandardTime →</span></span>';
  row.appendChild(cta);
  const step=()=>Math.max(260,row.clientWidth*.8);
  document.querySelector(".comm-prev").onclick=()=>row.scrollBy({left:-step(),behavior:"smooth"});
  document.querySelector(".comm-next").onclick=()=>row.scrollBy({left:step(),behavior:"smooth"});
  if(COMMUNITY.length<3)document.querySelector(".comm-ctrl").hidden=true;
  /* posts without a saved cover try TikTok's oEmbed in the browser */
  if(COMMUNITY.some(p=>!p.thumb)&&"IntersectionObserver" in window){const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){io.disconnect();loadPreviews()}},{rootMargin:"600px"});io.observe(row)}
})();
}

/* ---- protect the artwork ----
   Blocks right-click save, drag-to-desktop and long-press save on the art and calendar images.
   (No website can block screenshots; the full-size files are kept web-sized on purpose.) */
(function(){
  const ART_SEL="img, .art-frame, .pg, .strip-item, .y26-pics, .v-imgs, .ed-cover, canvas, .gal-item, .v2-art, .ha-wall";
  const hit=t=>t&&t.closest&&t.closest(ART_SEL);
  document.addEventListener("contextmenu",e=>{if(hit(e.target))e.preventDefault()});
  document.addEventListener("dragstart",e=>{if(hit(e.target))e.preventDefault()});
  document.querySelectorAll("img").forEach(i=>i.setAttribute("draggable","false"));
  new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{
    if(n.nodeType!==1)return;if(n.tagName==="IMG")n.setAttribute("draggable","false");
    n.querySelectorAll&&n.querySelectorAll("img").forEach(i=>i.setAttribute("draggable","false"));
  }))).observe(document.body,{childList:true,subtree:true});
})();

/* ---- home: columns of paintings drifting up and down behind the title ----
   Each column scrolls on its own loop, alternating direction, and the whole wall
   eases with the page as you scroll (parallax). */
/* shown everywhere; on phones the paintings sit above the wordmark instead of behind the text */
if(document.getElementById("heroWall")){
  /* the opening is the full collection, 2027 and 2026, each painting once */
  const k27=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"];
  const wall=document.getElementById("heroWall"),srcs=k27.flatMap((k,i)=>["art27/"+k+"-sm.jpg","art/"+ART[i].k+"-sm.jpg"]);
  const N=matchMedia("(max-width:720px)").matches?3:5,speeds=[62,48,70,54,66];
  for(let c=0;c<N;c++){
    const col=document.createElement("div");col.className="ha-col"+(c%2?" up":"");
    const tr=document.createElement("div");tr.className="ha-strip";tr.style.animationDuration=speeds[c%5]+"s";
    const pick=srcs.filter((_,i)=>i%N===c); /* every painting appears in exactly one column; the strip repeats only to loop */
    [...pick,...pick].forEach(s=>{const i=new Image();i.src=s;i.alt="";tr.appendChild(i)});
    col.appendChild(tr);wall.appendChild(col);
  }
  if(!reduce){
    const cols=[...wall.children];let ticking=false;
    addEventListener("scroll",()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{
      const y=scrollY;cols.forEach((c,i)=>c.style.transform=`translateY(${y*(i%2?-.18:.12)}px)`);
      wall.style.opacity=Math.max(0,1-y/700);ticking=false})},{passive:true});
  }
}

/* ---- loading screen: split-flap board, shown once per visit, then fades ---- */
(function(){
  const ld=document.getElementById("ld");if(!ld)return;
  document.body.classList.add("loading");
  const CH="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",wait=ms=>new Promise(r=>setTimeout(r,ms));
  const cells=[...ld.querySelectorAll(".ld-fl:not(.colon)")];
  const flip=async(c,i)=>{const s=c.querySelector("span"),final=s.textContent,n=reduce?1:14+i*7;
    for(let k=0;k<n;k++){s.textContent=k===n-1?final:CH[(Math.random()*CH.length)|0];
      c.classList.remove("tick");void c.offsetWidth;c.classList.add("tick");await wait(55+k*3)}};
  let loaded=document.readyState==="complete";if(!loaded)addEventListener("load",()=>loaded=true,{once:true});
  const close=()=>{ld.classList.add("out");document.body.classList.remove("loading");
    try{sessionStorage.setItem("bstSeen","1")}catch(e){}setTimeout(()=>ld.remove(),700)};
  (async()=>{
    await Promise.all(cells.map(flip));
    document.getElementById("ldCap").classList.add("on");
    await wait(reduce?200:900);
    while(!loaded)await wait(100);
    close();
  })();
  setTimeout(close,7000); /* never block the page for long */
})();


/* ---- home: today in the archive, and "show me another" ---- */
if(document.querySelector(".story")&&document.getElementById("tileBody")){
  const now=new Date(),r=momentsFor(now.getMonth()+1,now.getDate());
  const kick=document.getElementById("tileKick"),body=document.getElementById("tileBody");
  const put=(e,label)=>{showTile(e);kick.textContent=label};
  put(r.list[0],r.exact?"Today in the archive":"Closest to today");
  document.getElementById("tileNext").onclick=()=>{
    const e=ARCHIVE[(Math.random()*ARCHIVE.length)|0];
    body.classList.add("out");setTimeout(()=>{put(e,"From the archive");body.classList.remove("out")},reduce?0:300);
  };
}

/* the six 2027 paintings shown in "A glimpse into 2027"; the other six stay for pre-order */
const GLIMPSE27=["jan","feb","mar","jun","sep","dec"];
/* ---- home: the paintings, full size, as a sideways gallery ---- */
if(document.getElementById("gal")){
  const g=document.getElementById("gal");
  /* the date each painted moment happened (from the archive's own research) */
  const WHEN={jan:"January 1, 2024",feb:"February 26, 2017",mar:"March 14, 2022",apr:"April 6, 1909",may:"June 2, 2014",jun:"March 26, 2018",
    jul:"July 21, 2024",aug:"June 10, 1972",sep:"October 9, 2016",oct:"October 15, 1966",nov:"November 29, 1982",dec:"January 10, 2023"};
  /* 2027: Fritz von Eric's paintings for Version 2 (from the 2027 Figma file, white border trimmed) */
  const ART27=[
    ["jan","January 22, 2026","Sinners","Ryan Coogler's Sinners becomes the most Oscar-nominated film in history."],
    ["feb","February 15, 2024","Zendaya","Zendaya and stylist Law Roach turn Thierry Mugler's archival 1995 robot suit into a global moment at the Dune: Part Two premiere."],
    ["mar","March 14, 2017","Smino","Smino's debut album blkswn makes his St. Louis roots the center of something new."],
    ["apr","April 9, 2026","The 4 in the 5","Yvanna, Madisen, Drew and Gabriela make their first post and turn Black female friendship in New York into the main attraction."],
    ["may","May 17, 1875","Oliver Lewis","Oliver Lewis rides Aristides to win the first Kentucky Derby."],
    ["jun","June 19, 2026","The Obama Presidential Center","Barack and Michelle Obama open the Obama Presidential Center to the public on Chicago's South Side, on Juneteenth."],
    ["jul","July 3, 2019","The CROWN Act","California becomes the first state to ban discrimination based on natural hair."],
    ["aug","August 10, 1920","Mamie Smith","Mamie Smith records \u201cCrazy Blues,\u201d the first commercially successful blues recording by a Black singer."],
    ["sep","September 30, 2016","Solange","Solange releases A Seat at the Table, and \u201cCranes in the Sky\u201d with it."],
    ["oct","October 21, 2025","Grace Wales Bonner","Grace Wales Bonner is appointed creative director of Herm\u00e8s menswear."],
    ["nov","","Olamide Olowe","Olamide Olowe becomes the youngest Black woman to raise $10 million for her skincare brand, Topicals."],
    ["dec","December 3, 2015","The Wiz Live!","NBC's The Wiz Live! brings a landmark of Black theater to a new generation with an all-Black cast."]
  ];
  /* the six in "A glimpse into 2027" below are left out here */
  const items=ART27.filter(([k])=>!GLIMPSE27.includes(k)).map(([k,when,title,note])=>({src:"art27/"+k+".jpg",when:when?when+" \u00b7 2027 Archive":"2027 Archive",title,note}))
    ;
  items.forEach((it,i)=>{
    const f=document.createElement("figure");f.className="gal-item";
    const im=new Image();im.src=it.src;im.alt=it.title+", painted by Fritz von Eric";im.loading=i<3?"eager":"lazy";
    const c=document.createElement("figcaption");c.innerHTML='<span class="label"></span><b></b>';
    c.children[0].textContent=it.when;c.children[1].textContent=it.title;
    f.appendChild(im);f.appendChild(c);g.appendChild(f);
  });
  const step=d=>{const w=g.querySelector(".gal-item").offsetWidth+24;g.scrollBy({left:d*w,behavior:reduce?"auto":"smooth"})};
  document.getElementById("galPrev").onclick=()=>step(-1);document.getElementById("galNext").onclick=()=>step(1);
  g.addEventListener("keydown",e=>{if(e.key==="ArrowRight"){e.preventDefault();step(1)}if(e.key==="ArrowLeft"){e.preventDefault();step(-1)}});
}

/* the archive, de-duplicated and oldest first (used by the timeline and the archive page) */
const ALL=(()=>{const seen=new Set(),out=[];
  /* the same date can hold several moments, so only drop a repeat of the same moment (same date and same opening words) */
  const norm=t=>t.toLowerCase().replace(/[^a-z0-9]/g,"").slice(0,40);
  ARCHIVE.forEach(e=>{const k=e[0]+"-"+e[1]+"-"+e[2]+"-"+norm(e[3]);if(!seen.has(k)){seen.add(k);out.push(e)}});
  return out.sort((a,b)=>a[2]-b[2]||a[0]-b[0]||a[1]-b[1])})();
const fmtDate=e=>MONTHS[e[0]-1].slice(0,3)+" "+e[1];

/* ---- archive page: the scale, decade by decade, and every date ---- */
if(document.getElementById("arcList")){
  const all=ALL,list=document.getElementById("arcList");
  document.getElementById("nMoments").textContent=all.length;
  document.getElementById("nYears").textContent=(new Date().getFullYear()-all[0][2]);
  const decOf=e=>Math.floor(e[2]/10)*10;
  const decs={};all.forEach(e=>{(decs[decOf(e)]=decs[decOf(e)]||[]).push(e)});
  const k0=decOf(all[0]),k1=decOf(all[all.length-1]),keys=[];
  for(let d=k0;d<=k1;d+=10){keys.push(d);decs[d]=decs[d]||[]}
  const max=Math.max(...keys.map(k=>decs[k].length));
  const hint=document.querySelector(".scale-hint");if(hint)hint.textContent="From "+all[0][2]+" to now. Tap a decade to jump to it.";
  const tl=document.getElementById("tl");
  keys.forEach(d=>{
    const b=document.createElement("button");b.type="button";b.className="tl-d";b.setAttribute("role","listitem");
    b.setAttribute("aria-label",d+"s, "+decs[d].length+" moments");
    b.innerHTML='<span class="tl-bar"></span><span class="tl-y"></span>';
    b.querySelector(".tl-bar").style.height=(decs[d].length?Math.max(4,Math.round(decs[d].length/max*100)):1)+"%";
    if(!decs[d].length){b.disabled=true;b.classList.add("empty")}
    b.querySelector(".tl-y").textContent=(d%50===0||d===keys[0]||d===keys[keys.length-1])?String(d):"";
    b.onclick=()=>{const t=document.getElementById("d"+d);if(t)t.scrollIntoView({behavior:reduce?"auto":"smooth",block:"start"})};
    tl.appendChild(b);
  });
  const in27=new Set(M27.map(e=>e.join("|"))),in26=new Set(M.map(e=>e.join("|")));
  let ed="all",q="";
  const render=()=>{
    const ql=q.toLowerCase();
    const rows=all.filter(e=>(ed==="all"||(ed==="2027"?in27:in26).has(e.join("|")))&&(!ql||(e[3]+" "+e[2]+" "+MONTHS[e[0]-1]).toLowerCase().includes(ql)));
    list.innerHTML="";
    let dec=null,yr=null,ul=null;
    rows.forEach(e=>{
      const d=decOf(e);
      if(d!==dec){dec=d;const h=document.createElement("h2");h.className="arc-dec";h.id="d"+d;h.textContent=d+"s";list.appendChild(h);yr=null}
      if(e[2]!==yr){yr=e[2];const g=document.createElement("div");g.className="arc-yr";
        g.innerHTML='<p class="arc-y"></p><ul></ul>';g.firstChild.textContent=yr;list.appendChild(g);ul=g.lastChild}
      const li=document.createElement("li");li.innerHTML='<span class="label"></span><span></span>';
      li.firstChild.textContent=fmtDate(e);li.lastChild.textContent=e[3];ul.appendChild(li);
    });
    document.getElementById("arcCount").textContent=rows.length+(rows.length===1?" moment":" moments");
    if(!rows.length)list.innerHTML='<p class="dim">Nothing matches that yet. <a href="submit.html">Submit a moment</a>.</p>';
  };
  document.querySelectorAll("#arcEd button").forEach(b=>b.onclick=()=>{ed=b.dataset.e;
    document.querySelectorAll("#arcEd button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));render()});
  let qt;document.getElementById("arcQ").addEventListener("input",ev=>{clearTimeout(qt);qt=setTimeout(()=>{q=ev.target.value.trim();render()},120)});
  render();
}

/* ---- stronger artwork protection (Dec 2026) ----
   - copy, cut and "save page" / "print" shortcuts are blocked while art is on screen
   - images can't be selected, so they can't be copied and pasted
   - the art hides when the page is printed or saved as PDF
   - the art blurs when a screenshot shortcut starts
     (Cmd+Shift on Mac, Print Screen / Win+Shift on Windows).
   No website can fully stop screenshots, especially on phones: this makes it harder, not impossible. */
(function(){
  const root=document.documentElement;
  const shield=on=>root.classList.toggle("art-shield",on);
  document.addEventListener("copy",e=>{const s=getSelection();if(!s||!s.toString().trim()||document.querySelector(".art-shield")){e.preventDefault()}});
  document.addEventListener("cut",e=>e.preventDefault());
  document.addEventListener("selectstart",e=>{if(e.target.closest&&e.target.closest("img, figure, .gal, .ha-wall, .v2-art, canvas"))e.preventDefault()});
  let t;
  const flash=()=>{shield(true);clearTimeout(t);t=setTimeout(()=>shield(false),2500)};
  addEventListener("keydown",e=>{
    const k=(e.key||"").toLowerCase();
    if((e.metaKey||e.ctrlKey)&&["s","p","c"].includes(k)&&!(k==="c"&&(getSelection()||"").toString().trim())){e.preventDefault();if(k!=="c")flash()}
    if(e.key==="PrintScreen"||(e.metaKey&&e.shiftKey)||(e.ctrlKey&&e.shiftKey&&k==="s"))flash();
  });
  addEventListener("keyup",e=>{if(e.key==="PrintScreen"){flash();try{navigator.clipboard&&navigator.clipboard.writeText("")}catch(_){}}});
  /* (no blur on window focus loss: in embedded previews and split screens it hid the art from real visitors) */
  document.addEventListener("visibilitychange",()=>shield(document.hidden));
})();

/* ---- home: what sets the standard ----
   Four lenses as tabs. Each shows a moment from the archive on a split-flap date, beside one of
   Fritz von Eric's paintings. Plays on its own while in view, until someone touches it. */
if(document.getElementById("defStage")){
  const by=t=>t+", painted by Fritz von Eric";
  const WHAT=[
    ["Art","A painting, a record, a cover, a runway, a performance: anything Black creativity put into the world that changed what people thought was beautiful, possible or worth paying attention to."],
    ["Innovation","A patent, a company, a discovery, a seat at a table that didn’t exist before. We count doors that opened and stayed open for whoever came next."],
    ["Culture","The album, the premiere, the outfit, the slang, the dance that went everywhere, and how everyone else ended up copying it."],
    ["Joy","Births, founding days, wins, firsts and the parties that followed. If remembering it makes you proud, it belongs here."]
  ];
  /* [month, day, year, moment, painting, caption, colour picked from the painting] */
  const LENS=[
    [[8,10,1920,"Mamie Smith records “Crazy Blues,” the first commercially successful blues recording by a Black singer.","art27/aug.jpg",by("Mamie Smith"),"#E0463C"],
     [9,30,2016,"Solange releases A Seat at the Table, and “Cranes in the Sky” with it.","art27/sep.jpg",by("Solange"),"#E37A98"],
     [2,26,2017,"Moonlight wins Best Picture, the first all-Black-cast LGBTQ film to take the Academy's highest honor.","art/feb.jpg",by("Moonlight"),"#5B80CC"]],
    [[4,6,1909,"Matthew Henson becomes one of the first people to reach the North Pole.","art/apr.jpg",by("Matthew Henson"),"#82A3C4"],
     [1,1,2024,"Donye Taylor launches Nuclei, a home goods brand that sells philosophies as products.","art/jan.jpg",by("Donye Taylor"),"#8FB8F0"],
     [3,26,2018,"Virgil Abloh is named artistic director of Louis Vuitton menswear, the first person of African descent to lead design at the house.","art/jun.jpg",by("Virgil Abloh"),"#6F8CC6"]],
    [[12,3,2015,"NBC's The Wiz Live! brings a landmark of Black theater to a new generation with an all-Black cast.","art27/dec.jpg",by("The Wiz Live!"),"#3BA36E"],
     [2,15,2024,"Zendaya and stylist Law Roach turn Mugler's archival 1995 robot suit into a global moment at the Dune: Part Two premiere.","art27/feb.jpg",by("Zendaya"),"#D8423C"],
     [11,29,1982,"Michael Jackson releases Thriller, on its way to becoming the best-selling album of all time.","art/nov.jpg",by("Thriller"),"#6D7FD6"]],
    [[6,10,1972,"Soul Train airs its first national episode, and Black joy goes coast to coast every Saturday.","art/aug.jpg",by("Soul Train"),"#E69736"],
     [7,21,2024,"Serena Page and Kordell Beckham become the first Black couple to win Love Island USA.","art/jul.jpg",by("Serena Page & Kordell Beckham"),"#F19BDD"],
     [1,10,2023,"Quinta Brunson wins a Golden Globe for a comedy she created, wrote and stars in.","art/dec.jpg",by("Quinta Brunson"),"#E6B87B"]]
  ];
  const root=document.querySelector(".def"),tabs=[...document.querySelectorAll(".def-l")];
  const stage=document.getElementById("defStage"),img=document.getElementById("defImg"),cap=document.getElementById("defCap");
  const board=document.getElementById("defBoard"),mom=document.getElementById("defMoment");
  const txt=document.getElementById("defText"),when=document.getElementById("defWhen");
  const CH="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",wait=ms=>new Promise(r=>setTimeout(r,ms));
  const T=6000;root.style.setProperty("--def-t",T+"ms");
  /* board: MMM · DD · YYYY */
  const cells=[3,2,4].flatMap(n=>{const g=document.createElement("div");g.className="def-grp";
    for(let i=0;i<n;i++){const c=document.createElement("div");c.className="def-fl";c.innerHTML="<span></span>";g.appendChild(c)}
    board.appendChild(g);return [...g.children]});
  let run=0;
  const flipTo=str=>{const id=++run;
    cells.forEach(async(c,i)=>{const s=c.firstChild,n=reduce?1:4+i;
      for(let k=0;k<n;k++){if(id!==run)return;s.textContent=k===n-1?str[i]:CH[(Math.random()*CH.length)|0];
        c.classList.remove("tick");void c.offsetWidth;c.classList.add("tick");await wait(45+k*4)}})};
  const pad=n=>String(n).padStart(2,"0");
  let li=0,mi=0,timer=null,auto=false;
  const restartBar=()=>{const p=tabs[li].querySelector(".def-prog");p.style.animation="none";void p.offsetWidth;p.style.animation=""};
  const what=document.getElementById("defWhat"),count=document.getElementById("defCount");
  const show=()=>{const e=LENS[li][mi];
    count.textContent=(mi+1)+" / "+LENS[li].length;
    root.style.setProperty("--def-c",e[6]);
    flipTo(MONTHS[e[0]-1].slice(0,3).toUpperCase()+pad(e[1])+e[2]);
    mom.classList.add("out");img.classList.add("out");
    setTimeout(()=>{when.textContent=MONTHS[e[0]-1]+" "+e[1]+", "+e[2]+": ";txt.textContent=e[3];mom.classList.remove("out");
      cap.textContent=e[5];img.alt=e[5];
      if(img.getAttribute("src")===e[4])img.classList.remove("out");
      else{img.onload=()=>img.classList.remove("out");img.src=e[4]}},reduce?0:300)};
  const pick=(i,focus)=>{li=i;mi=0;
    tabs.forEach((t,k)=>{t.setAttribute("aria-selected",String(k===i));t.tabIndex=k===i?0:-1});
    what.textContent=WHAT[i][1];
    stage.setAttribute("aria-labelledby",tabs[i].id);if(focus)tabs[i].focus();restartBar();show()};
  const stop=()=>{auto=false;root.classList.remove("auto");clearInterval(timer)};
  const play=()=>{if(reduce||auto)return;auto=true;root.classList.add("auto");restartBar();
    timer=setInterval(()=>{if(mi<LENS[li].length-1){mi++;restartBar();show()}else pick((li+1)%LENS.length)},T)};
  tabs.forEach((t,i)=>{t.onclick=()=>{stop();pick(i)};
    t.addEventListener("keydown",e=>{const k={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];
      if(k){e.preventDefault();stop();pick((i+k+tabs.length)%tabs.length,true)}})});
  document.getElementById("defNext").onclick=()=>{stop();mi=(mi+1)%LENS[li].length;show()};
  pick(0);
  if("IntersectionObserver" in window){let touched=false;root.addEventListener("pointerdown",()=>touched=true);root.addEventListener("keydown",()=>touched=true);
    new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!touched)play();else if(!e.isIntersecting)stop()}),{threshold:.35}).observe(root)}
}

/* =========================================================
   Dec 14 2026 edits
   ========================================================= */

/* ---- phones: the wordmark fills the width of the screen ---- */
(function(){
  const h=document.querySelector(".ha-mark");if(!h)return;
  const mq=matchMedia("(max-width:720px)");
  const fit=()=>{
    if(!mq.matches){h.style.fontSize="";return}
    const probe=document.createElement("span");
    probe.style.cssText="position:absolute;visibility:hidden;white-space:nowrap;font:inherit;letter-spacing:inherit;font-size:100px";
    h.appendChild(probe);
    let w=0;h.querySelectorAll(".rise").forEach(r=>{probe.textContent=r.textContent.trim();
      const pad=r.classList.contains("i")?90*.9:0;w=Math.max(w,probe.getBoundingClientRect().width+pad)});
    probe.remove();
    const avail=h.clientWidth;
    if(w&&avail)h.style.fontSize=Math.floor(100*avail/w*0.995)+"px";
  };
  fit();addEventListener("resize",fit);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
})();

/* ---- home: the archive as a timeline ----
   Desktop: every year is a mark on one line. Hover (or focus) a year and it opens to show its dates.
   Phones: the same years as a vertical list that animates in as you scroll. */
if(document.getElementById("yt")){
  const years=[];ALL.forEach(e=>{const l=years[years.length-1];if(l&&l.y===e[2])l.list.push(e);else years.push({y:e[2],list:[e]})});
  const track=document.getElementById("ytTrack"),panel=document.getElementById("ytPanel"),yt=document.getElementById("yt");
  const hint=document.getElementById("ytHint");if(hint)hint.textContent="From "+years[0].y+" to now. "+(matchMedia("(max-width:760px)").matches?"Scroll through the years.":"Hover a year to open it.");
  const max=Math.max(...years.map(y=>y.list.length));
  const marks=new Set([years[0].y,years[years.length-1].y]);
  /* a handful of evenly spaced labels so the line reads as time */
  const every=Math.ceil(years.length/8);years.forEach((y,i)=>{if(i%every===0&&i<years.length-every/2)marks.add(y.y)});
  const btns=years.map((y,i)=>{
    const b=document.createElement("button");b.type="button";b.className="yt-y";b.setAttribute("role","listitem");
    b.setAttribute("aria-label",y.y+", "+y.list.length+(y.list.length===1?" moment":" moments"));
    b.style.setProperty("--h",(18+Math.round(Math.sqrt(y.list.length/max)*82))+"%");
    b.innerHTML='<span class="yt-bar"></span><span class="yt-lab"></span>';
    b.querySelector(".yt-lab").textContent=y.y;if(marks.has(y.y))b.classList.add("mark");
    b.addEventListener("mouseenter",()=>open(i));b.addEventListener("focus",()=>open(i));b.addEventListener("click",()=>open(i));
    track.appendChild(b);return b;
  });
  let cur=-1;
  function open(i){
    if(i===cur)return;cur=i;const y=years[i];
    btns.forEach((b,k)=>{const d=Math.abs(k-i);b.classList.toggle("on",d===0);b.classList.toggle("near",d===1);b.classList.toggle("near2",d===2)});
    panel.innerHTML='<div class="yt-ph"><b></b><span class="label"></span></div><ul class="yt-ul"></ul>';
    panel.querySelector("b").textContent=y.y;
    panel.querySelector(".label").textContent=y.list.length+(y.list.length===1?" moment":" moments");
    const ul=panel.querySelector("ul");
    y.list.forEach((e,k)=>{const li=document.createElement("li");li.style.setProperty("--k",Math.min(k,12));
      li.innerHTML='<span class="label"></span><span></span>';li.firstChild.textContent=fmtDate(e);li.lastChild.textContent=e[3];ul.appendChild(li)});
    ul.classList.toggle("cols",y.list.length>4);
    /* the caret points at the year */
    const r=btns[i].getBoundingClientRect(),pr=yt.getBoundingClientRect();
    panel.style.setProperty("--x",(r.left+r.width/2-pr.left)+"px");
    panel.classList.remove("in");void panel.offsetWidth;panel.classList.add("in");
  }
  track.addEventListener("keydown",e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(k&&cur>-1){e.preventDefault();btns[Math.max(0,Math.min(btns.length-1,cur+k))].focus()}});
  open(years.length-1);
  addEventListener("resize",()=>{if(cur<0)return;const r=btns[cur].getBoundingClientRect(),pr=yt.getBoundingClientRect();
    panel.style.setProperty("--x",(r.left+r.width/2-pr.left)+"px")});

  /* phones: a glimpse, not the whole list. The screen pins while a dozen years from across
     the archive roll past as you scroll, one moment each, then it lets go. */
  const m=document.getElementById("ytm");
  /* hand-picked IYKYK moments from the 2027 calendar: [month, day, year, opening words] */
  const PICKS=[[3,25,1843,"Explorer Jacob Dodson"],[2,2,1897,"Inventor Alfred L. Cralle"],[8,1,1966,"Marie Van Brittan Brown"],
    [3,28,1987,"Don Cornelius"],[9,1,1999,"BlackPlanet"],[10,7,2008,"Season 1 of The Real Housewives"],[6,7,2013,"Kaytranada"],
    [6,21,2014,"The wildly popular phrase"],[12,21,2020,"The satirical"],[6,21,2025,"Content creator Juhm"],[4,9,2026,"\"The 4 in the 5\""],
    [6,22,2026,"Earthsignchels"]];
  const G=PICKS.map(([mo,da,yr,w])=>M27.find(e=>e[0]===mo&&e[1]===da&&e[2]===yr&&e[3].replace(/^\W+/,"").startsWith(w.replace(/^\W+/,""))||e[0]===mo&&e[1]===da&&e[2]===yr&&e[3].includes(w))).filter(Boolean);
  m.style.setProperty("--n",G.length);
  m.innerHTML='<div class="ytg-pin"><div class="ytg-top"><span class="label" id="ytgCount"></span><span class="label">Keep scrolling</span></div>'+
    '<div class="ytg-yr" aria-hidden="true"><div class="ytg-reel" id="ytgReel"></div></div>'+
    '<div class="ytg-txt" aria-live="polite"><p class="label" id="ytgDate"></p><p class="ytg-m" id="ytgM"></p></div>'+
    '<div class="ytg-line"><i id="ytgFill"></i>'+G.map((e,k)=>'<b style="left:'+(k/(G.length-1)*100)+'%"></b>').join("")+'</div>'+
    '<div class="ytg-ends"><span class="label">'+G[0][2]+'</span><span class="label">'+G[G.length-1][2]+'</span></div></div>';
  const reel=document.getElementById("ytgReel");
  G.forEach(e=>{const d=document.createElement("span");d.textContent=e[2];reel.appendChild(d)});
  const cnt=document.getElementById("ytgCount"),dt=document.getElementById("ytgDate"),mt=document.getElementById("ytgM"),fill=document.getElementById("ytgFill"),txt=m.querySelector(".ytg-txt");
  const dots=[...m.querySelectorAll(".ytg-line b")];
  let gi=-1;
  const set=k=>{if(k===gi)return;gi=k;const e=G[k];
    reel.style.transform="translateY("+(-k*100/G.length)+"%)";
    cnt.textContent=String(k+1).padStart(2,"0")+" / "+String(G.length).padStart(2,"0");
    dots.forEach((d,x)=>d.classList.toggle("on",x<=k));
    txt.classList.remove("in");void txt.offsetWidth;
    dt.textContent=MONTHS[e[0]-1]+" "+e[1]+", "+e[2];mt.textContent=e[3];txt.classList.add("in")};
  const tick=()=>{
    if(!matchMedia("(max-width:760px)").matches)return;
    const r=m.getBoundingClientRect(),run=m.offsetHeight-innerHeight;
    const p=Math.min(1,Math.max(0,-r.top/Math.max(1,run)));
    fill.style.width=(p*100)+"%";
    set(Math.min(G.length-1,Math.floor(p*G.length*.999)));
  };
  let raf=0;addEventListener("scroll",()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;tick()})},{passive:true});
  addEventListener("resize",tick);set(0);tick();
}

/* ---- home: a glimpse into 2027, six paintings; the rest are for pre-order ---- */
if(document.getElementById("gl")){
  const T27={jan:"Sinners",feb:"Zendaya",mar:"Smino",apr:"The 4 in the 5",may:"Oliver Lewis",jun:"The Obama Presidential Center",jul:"The CROWN Act",aug:"Mamie Smith",sep:"Solange",oct:"Grace Wales Bonner",nov:"Olamide Olowe",dec:"The Wiz Live!"};
  const K=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"];
  const g=document.getElementById("gl"),more=document.getElementById("glMore"),note=document.getElementById("glNote"),dlg=document.getElementById("glDlg");
  const SIX26=["feb","may","jun","aug","nov","dec"];
  let y="2027";
  const render=()=>{
    g.innerHTML="";
    const keys=y==="2027"?GLIMPSE27:SIX26;
    keys.forEach((k,i)=>{
      const n=K.indexOf(k),title=y==="2027"?T27[k]:ART[n].title;
      const f=document.createElement("figure");f.className="gl-item";f.style.setProperty("--i",i);
      const im=new Image();im.loading="lazy";im.src=(y==="2027"?"art27/":"art/")+k+"-sm.jpg";im.alt=title+", painted by Fritz von Eric for "+MONTHS[n]+" "+y;
      const c=document.createElement("figcaption");c.innerHTML='<span class="label"></span><b></b>';
      c.firstChild.textContent=MONTHS[n]+" "+y;c.lastChild.textContent=title;
      f.appendChild(im);f.appendChild(c);g.appendChild(f);
    });
    g.classList.remove("swap");void g.offsetWidth;g.classList.add("swap");
    note.textContent=y==="2027"?"6 of 12 paintings":"2026 · Sold out · 6 of 12 paintings";
    more.textContent=y==="2027"?"See more":"See all of 2026";
  };
  document.querySelectorAll("#glYrs button").forEach(b=>b.onclick=()=>{y=b.dataset.y;
    document.querySelectorAll("#glYrs button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));render()});
  more.onclick=()=>{if(y==="2026"){location.href="art.html";return}
    if(dlg.showModal)dlg.showModal();else location.href="https://yournuclei.com/cart/49189433639049:1"};
  document.getElementById("glX").onclick=()=>dlg.close();
  dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
  render();
}

/* ---- home: what the press has said ----
   Quotes are taken word for word from the two articles. To add customer reviews,
   add real ones here as {q:"...", who:"Name", src:"Verified buyer"}. */
const QUOTES=[
  {q:"It’s a cultural artifact meant to live in your home.",who:"Savannah West",src:"Home & Texture"},
  {q:"Each piece carried weight. These are iconic, almost sacred moments in our collective history.",who:"Fritz von Eric",src:"Hypebae"},
  {q:"I wanted to portray Blackness and Black excellence the way that I see it.",who:"Donye Taylor",src:"Hypebae"},
  {q:"My goal is to make fine art accessible.",who:"Donye Taylor",src:"Home & Texture"},
  {q:"This calendar was a moment. What’s next is the world around it.",who:"Fritz von Eric",src:"Hypebae"}
];
if(document.getElementById("qsTrack")){
  const t=document.getElementById("qsTrack"),cnt=document.getElementById("qsCount");let i=0,timer;
  QUOTES.forEach(q=>{const f=document.createElement("figure");f.className="qs-q";
    f.innerHTML='<blockquote></blockquote><figcaption><b></b><span class="label"></span></figcaption>';
    f.querySelector("blockquote").textContent="“"+q.q.replace(/[.]$/,"")+".”";f.querySelector("b").textContent=q.who;f.querySelector(".label").textContent=q.src;
    t.appendChild(f)});
  const show=n=>{i=(n+QUOTES.length)%QUOTES.length;[...t.children].forEach((f,k)=>{f.classList.toggle("on",k===i);f.setAttribute("aria-hidden",String(k!==i))});
    cnt.textContent=(i+1)+" / "+QUOTES.length};
  const go=d=>{clearInterval(timer);show(i+d)};
  document.getElementById("qsPrev").onclick=()=>go(-1);document.getElementById("qsNext").onclick=()=>go(1);
  show(0);if(!reduce)timer=setInterval(()=>show(i+1),7000);
  let sx=null;t.addEventListener("touchstart",e=>sx=e.touches[0].clientX,{passive:true});
  t.addEventListener("touchend",e=>{if(sx===null)return;const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40)go(dx<0?1:-1);sx=null});
}

/* ---- phones: a menu button so every page is one tap away ---- */
(function(){
  const bar=document.querySelector(".bar"),nav=document.getElementById("nav");if(!bar||!nav)return;
  const b=document.createElement("button");b.type="button";b.className="menu-btn";b.setAttribute("aria-expanded","false");b.setAttribute("aria-controls","nav");b.textContent="Menu";
  bar.insertBefore(b,nav);
  const set=on=>{document.body.classList.toggle("menu-open",on);b.setAttribute("aria-expanded",String(on));b.textContent=on?"Close":"Menu"};
  b.onclick=()=>set(!document.body.classList.contains("menu-open"));
  nav.addEventListener("click",e=>{if(e.target.closest("a"))set(false)});
  addEventListener("keydown",e=>{if(e.key==="Escape")set(false)});
})();
