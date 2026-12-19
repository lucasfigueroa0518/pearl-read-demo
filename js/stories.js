// The four Pearl Stories (https://claude.ai/artifact/Lk53kpbx2Eqvm8tusQJbUj, Dec 19). The demo carries chapter 1 of
// each, word for word. Paragraphs are separated by blank lines; js/app.js cuts them into cards, keeping a line of
// dialogue and its "she said" on one card.
window.STORIES = [
  {
    id: "holmes",
    title: "Sherlock Holmes",
    art: "art/story-holmes.jpg",
    blurb: "Modern Boston. Sherlock Holmes solves cases by reading lips, and a silent message on a hallway camera pulls Watson into his own past.",
    chapters: 6,
    tint: ["#cdd3ff", "#e4e8ff"],
    next: "Chapter 2: The Old Gate",
    chapter: "Chapter 1: The Text at Midnight",
    text: `The rain had not stopped for three days in Boston.

Watson was half asleep on the couch when someone knocked on the door. It was a hard, fast knock, the kind people use when they are scared. He checked the clock on the wall. It was eleven at night.

He opened the door. A young woman stood there, soaking wet and holding her phone in both hands. Her coat was too thin for the weather. Her hair was stuck to her face.

“I’m sorry,” she said. “I know it’s late. Is this where Sherlock Holmes lives?”

“It is,” Watson said. “Come in before you freeze.”

Her name was Maya Cole, and her hands would not stop shaking. Watson gave her a towel and a cup of hot tea. She held the cup but did not drink.

Holmes was still at his desk by the window. He did not look up. He was reading three newspapers at once, and he had a pen in his teeth.

“You took the late train from Cambridge,” Holmes said, without turning around. “You work with numbers, probably at a bank. And you lost a glove on the way here.”

Maya looked down at her one bare hand and went white.

“How could you know that?”

“Your ticket is in your coat pocket. The color of the edge tells me the line. Your right hand has a small mark on the side, from hours of typing numbers on a keypad. And one hand is red from the cold while the other is not.” He finally turned. “Now. Why are you here at eleven on a Tuesday night?”

Maya took a deep breath.

“Someone sent a text from my phone,” she said. “At midnight, last night. I was asleep. My phone was locked, and it was on the table next to my bed.”

“Who did it go to?” Watson asked.

“To me. It was from my number, to my number.” She held out the phone. “But it’s gone now. It deleted itself.”

Holmes stood. He crossed the room in four long steps and took the phone from her.

“Read it to me,” he said. “Exactly as it was written. Every word.”

Maya closed her eyes. “It said, I know what you did. Meet me at the rail yard. Come alone.”

“And then?”

“Then I watched it disappear. I tried to save it. I tried to take a picture of the screen. But it was gone before I could.”

Watson leaned forward. “Did you check the phone for a virus? Someone could have hacked it.”

“I checked it three times. I even took it to a store this morning. The man said the phone was clean. Every single time.” She pushed her wet hair back. “You can search my email and every chat I have. I’ll give you my password. I don’t care. I just want to know who is doing this.”

Holmes was quiet. He turned the phone over in his long, thin hands. He looked at it the way other men look at a map.

“What did you do, Miss Cole?” he asked.

“Nothing.”

“The text says you did something.”

“I don’t know what it means. I swear I don’t.”

Holmes watched her face for a long moment. Then he nodded, as if she had passed a test.

“Do you have a camera in your home?”

“Yes. In the hallway. My landlord put it in after a break-in last year.”

“Show me the video from last night. From eleven until one.”

Maya opened an app on her phone. Her hands were still shaking, so Watson held the phone steady while she found the right day. She pressed play.

The clip had no sound. It showed a narrow hallway, a coat rack, and the door to her bedroom. For a long time, nothing happened. The time in the corner ticked forward. Eleven forty. Eleven fifty. Eleven fifty five.

Then the bedroom door opened.

A figure stepped out. It wore a long dark coat and a hat pulled low. Its face was hidden in shadow. It was holding Maya’s phone.

Maya put a hand over her mouth. “That was in my room,” she said. “While I was asleep.”

The figure typed something on the phone, quick and calm. Then it walked down the hallway, toward the camera. It stopped right in front of it.

Then it looked straight up into the lens.

“There,” Holmes said softly. “There you are.”

The face was still in shadow, but the lips were clear. They moved slowly and carefully, without a single sound. The figure was saying something. It said the same thing twice.

“I feel like I’m losing my mind,” Maya said. “What is it doing?”

Watson leaned in, but he could not tell what was said. He had never been able to read lips. To him it looked like a mouth opening and closing.

Holmes watched the clip once. Then he played it a second time. Then a third.

He doesn’t need sound, Watson thought. He never has.

Holmes read lips the way most people read a page. He had learned it years ago, he said, from an old woman who sold fish at the harbor. She had been deaf since she was a child. She could read a man’s lips from across the street. And she could tell when he was lying.

“Well?” Maya asked. “What did it say?”

Holmes was quiet for a long, cold moment. He set the phone down on the desk.

“It said, Tuesday at midnight. The old gate. I’ll be waiting.”

“Tonight,” Watson said. “That’s tonight.”

“Yes.”

Maya stood up so fast that her tea spilled. “I’m not going. I’m not going to some rail yard at midnight to meet a man who was in my bedroom.”

“No,” Holmes said. “You are not.”

But he did not look relieved. He picked up the phone again and played the last few seconds one more time. Watson saw his friend’s jaw go tight.

“Holmes,” Watson said. “What’s wrong? What else did it say?”

Holmes turned the screen so they could both see it. The figure was still looking into the camera. Its lips were moving again, after the message about the gate.

“It said one more thing,” Holmes said. “At the very end. Almost like a whisper.”

The figure was mouthing one name, again and again.

It was not Maya’s name.

Holmes looked up from the screen, straight at his friend.

“It was yours, Watson. It said your name.”`,
  },
  {
    id: "dracula",
    title: "Dracula",
    art: "art/story-dracula.jpg",
    blurb: "Modern Boston. A young real estate agent sells the Count a church by the harbor, and his fiancée, a night nurse, ends up the only one who can hear the Count coming.",
    chapters: 6,
    tint: ["#ffc6de", "#ffd2b8"],
    next: "Chapter 2: Mina Doesn’t Sleep",
    chapter: "Chapter 1: The Client Who Never Turned On His Camera",
    text: `Jonathan Harker had closed a lot of deals in his short career. He had never closed one like this.

The client was a man called Count Dracula. He was buying an old church by the harbor in Boston, plus three warehouses and a house on the hill. He was paying cash. He had never asked about the price. Not once.

And he had never turned on his camera.

Every Monday at nine at night, Jonathan logged into a video call with him. Every Monday, the Count’s square on the screen was black. Just a name in white letters and a voice.

It was a strange voice. Deep and slow, with an accent Jonathan could not place. It made every word sound old.

“Mr. Harker,” the voice said on the last call. “I am tired of signing papers through a screen. I would like you to bring them to me. In person.”

“Of course,” Jonathan said. “Where should I meet you?”

“At my home. In the mountains of Transylvania. I will send you a ticket.”

Jonathan laughed, because he thought it was a joke. It was not a joke. The next morning, a plane ticket was in his email. First class, Boston to Bucharest, leaving Friday.

“You’re going to Romania,” Mina said. “This weekend. To meet a man you’ve never seen.”

“He’s paying for everything. And my boss says if I close this deal, I make partner.”

Mina sat on the edge of their bed and crossed her arms. She was a nurse on the night shift at Mass General. She was still wearing her blue scrubs. She had seen a lot of strange things at three in the morning. She did not like the sound of this.

“Send me a text every night,” she said. “Every single night. Or I’m getting on a plane and coming to find you.”

“Every night,” Jonathan promised. He kissed her. “I’ll be back before you even miss me.”

The trip took two days. A plane to Bucharest. A train north. A long, slow bus up into the mountains, where the roads got narrow and the trees got dark.

The other people on the bus stared at him. An old woman across the aisle kept looking at his neck. When he got off at the last stop, she grabbed his hand. She pressed something into it.

It was a small silver cross on a chain.

“For your mother’s sake,” she whispered in broken English. “Wear it.”

Jonathan wanted to give it back. But the bus was already pulling away. He put the cross in his pocket.

A black car was waiting for him. The driver was tall and thin and wore gloves. He did not speak. He did not look at Jonathan once. He drove up the mountain in the dark, faster than anyone should drive on roads like that.

Wolves howled somewhere in the trees. Jonathan checked his phone. One bar. Then no bars.

The castle came out of the night all at once. It was huge and black, with towers like broken teeth. Only one window was lit.

The Count was waiting at the door.

He was an old man, tall and thin, with a long white mustache and a face as pale as paper. His eyes were very dark. His hands were cold when he shook Jonathan’s hand. Colder than the night.

“Welcome to my home, Mr. Harker,” he said. It was the voice from the calls. “Come in freely. Go safely. And leave something of the happiness you bring.”

Jonathan stepped inside. The door closed behind him with a heavy sound.

The Count had made dinner. Roast chicken, bread, cheese, a bottle of red wine. But he did not eat. He sat across the table and watched Jonathan eat, his long fingers folded under his chin.

“You’re not hungry?” Jonathan asked.

“I have already dined,” the Count said. And he smiled.

His teeth were very white. And very sharp.

After dinner they went over the papers. The Count signed each page with a long black pen. He asked many questions about Boston. Where did people live? How crowded were the streets? How many people walked by the harbor at night?

“Why do you want to know?” Jonathan asked.

“I am a curious man,” the Count said. “I have been alone in these mountains for a very long time. I would like to be around people again.”

That night, Jonathan could not sleep. The room the Count had given him was cold and very large. He tried to text Mina, but there was still no signal.

At midnight he got up to find a bathroom. The halls were dark. He used the light on his phone.

He passed a long mirror on the wall. He stopped to fix his hair.

That was when he saw the Count. Standing right behind him, close enough to touch.

Jonathan jumped and turned. “I’m sorry, I didn’t hear you.”

The Count was standing in the hallway with a candle. He looked calm. He looked kind.

Jonathan turned back to the mirror.

He saw himself. He saw the hallway behind him, and the stone walls, and the candle floating in the air.

He did not see the Count.

The candle was there. The hand that held it was not.

Jonathan’s heart stopped. Very slowly, he turned around again.

The Count was smiling.

“You should not walk these halls at night, Mr. Harker,” he said softly. “This is a very old house. And there are things in it that are hungry.”

Jonathan went back to his room. He locked the door. He sat on the bed and held the silver cross until the sun came up.

In the morning, he went to the front door to get some air.

The door was locked. From the outside.

He tried the windows. They were barred. He tried every door in the castle, one after another.

All of them were locked.`,
  },
  {
    id: "hood",
    title: "Robin Hood",
    art: "art/story-hood.jpg",
    blurb: "A modern Robin Hood. A coder gets fired for finding the bank skimming money from his old neighborhood, Sherwood, and pulls together a crew to send it all back.",
    chapters: 5,
    tint: ["#d9f0d2", "#cdd3ff"],
    next: "Chapter 2: Friar Tuck’s Kitchen",
    chapter: "Chapter 1: Fired on a Friday",
    text: `Robin Locksley found the fraud on a Thursday. He was fired on a Friday.

He worked on the tech team at Nottingham Bank, on the forty first floor of a glass tower downtown. It was a good job. Free lunch, a view of the river, a laptop that cost more than his car. He was twenty six, and he had worked there for three years.

On Thursday night, he was cleaning up some old code when he noticed something strange. Small amounts of money were moving out of customer accounts. Five dollars here. Twelve dollars there. Always late at night. Always from the oldest accounts in the bank.

Most of those accounts belonged to people in Sherwood.

Sherwood was the neighborhood where Robin grew up. It was on the east side of the city, by the old rail line. It had brick houses, a corner store, and a church with a food pantry. It also had a park with the biggest oak tree in the state. It was not a rich place. But it was a good one.

Robin followed the money. It took him until two in the morning. The money went through six accounts, then ten, then twenty. It went in circles. And in the end it landed in one place. A company called Gisborne Holdings.

He knew that name. Guy Gisborne was the right hand man of the bank’s new CEO. The CEO who had just told the whole city that Nottingham Bank was buying up Sherwood. Every house, every store, every inch of the park. They were going to tear it all down and build luxury towers.

The CEO’s name was Victor Vane. But everyone at the bank just called him the Sheriff. He liked it. He thought it made him sound tough.

On Friday morning, Robin sent an email to his boss. He attached everything. The accounts, the money, the code. He wrote, I think someone is stealing from our customers. I think it’s coming from the top.

At ten o’clock, two security guards came to his desk.

“Mr. Locksley,” one of them said. “Please come with us.”

They walked him to a small room on the forty second floor. Guy Gisborne was waiting. He was a tall man with a black suit and slick black hair. He was holding Robin’s email, printed out on paper.

“Sit,” Gisborne said.

Robin sat.

“This is a very creative piece of writing,” Gisborne said. “Very creative. And very wrong. You made a mistake in your math. A big one.”

“I didn’t make a mistake.”

Gisborne smiled. It was a thin smile, like a knife. “You’re fired, Robin. Effective now. Leave your laptop. Leave your badge. If you talk about this to anyone, the bank will sue you for every penny you have.” He leaned in. “Which, I should add, is not very many pennies.”

Robin walked out of the glass tower at ten thirty in the morning, with all his things in one cardboard box.

He did not go home. He took the bus to Sherwood.

He got off at the corner of Oak and Main. He walked past the corner store, where Mr. Patel waved at him from behind the counter. He walked past the church, where the line for the food pantry was already out the door. He walked into the park and sat down on the bench under the big oak tree.

That was when he saw the signs.

They were bright orange, and they were everywhere. Stapled to every telephone pole. Taped to every door. Stuck in the grass of every yard.

NOTICE TO VACATE. Property acquired by Nottingham Bank. All residents must leave within thirty days.

Robin pulled one off the nearest tree. His hands were shaking.

“You going to read that or eat it?” said a voice.

He looked up. A man was standing on the footbridge over the creek. He was enormous. He had to be close to seven feet tall, with a big brown beard and arms like tree trunks. He was holding a push broom.

“Sorry,” Robin said. “Do I know you?”

“You’re on my bridge,” the man said. “I sweep this bridge every morning. Have for ten years. You’re standing on the part I haven’t swept.”

“It’s not your bridge. It’s a public bridge.”

“Not after thirty days it isn’t.” The man pointed his broom at the orange sign in Robin’s hand. “After thirty days, it’s the bank’s bridge. And then they’ll knock it down.”

Robin stood up. He walked onto the bridge, right up to the big man.

“I’m not moving,” he said.

“Then I’ll move you.”

The man swung the broom, not hard, but fast. Robin ducked. He grabbed the other end. For a second they were both holding the broom, pulling, neither one letting go. Then the big man’s boot slipped on the wet wood. He went over the rail with a huge splash, right into the creek.

He came up spitting water. And then, to Robin’s surprise, he started to laugh. A big, loud, happy laugh that bounced off the trees.

“Nobody’s done that in ten years,” he said. He held up a hand. Robin pulled him out. It was like pulling a car. “My name’s John. People call me Little John.”

“Because you’re huge.”

“Because people are funny.” John wiped the water from his beard. “You’re the Locksley kid. Marian’s friend. You work at the bank.”

“Worked,” Robin said. “They fired me an hour ago.”

“Why?”

Robin told him. All of it. The money, the accounts, Gisborne Holdings, the Sheriff.

John listened. His face got darker and darker.

“So they’re stealing from us,” he said. “To buy our homes. With our own money.”

“That’s what I think.”

“Can you prove it?”

“I could. But they took my laptop. They took everything.”

Robin’s phone buzzed in his pocket. He pulled it out.

It was a text from his bank. Not Nottingham Bank. His own personal bank.

Your account has been frozen due to suspected fraud. Balance, zero dollars.

Then a second text came in, from a number he didn’t know.

It said, You have nothing now, Robin. Go home and stay quiet. Or next time, it will be worse.`,
  },
  {
    id: "silver",
    title: "Oz",
    art: "art/story-oz.jpg",
    blurb: "Dorothy in Oz, following the original 1900 book: silver shoes, a one-eyed witch, and a twelve year old Dorothy whose phone dies in the first chapter.",
    chapters: 5,
    tint: ["#e6ecf2", "#ffe6ef"],
    next: "Chapter 2: The Road of Yellow Brick",
    chapter: "Chapter 1: Two Percent",
    text: `Dorothy Gale was twelve years old, and her phone was at two percent.

She was sitting on the porch of her aunt and uncle’s farmhouse in Kansas, holding it up to the sky. There was one bar of signal out here, on a good day. Today was not a good day. The sky to the west had gone a strange green color, like old pennies, and the wind had stopped completely.

“Dorothy,” Aunt Em called from the kitchen. “Get inside. Now.”

“One second. I’m sending a text to Mom.”

Her mom was in the army, stationed overseas. Dorothy had been living with Aunt Em and Uncle Henry for eight months. She had a rule. She sent her mom a text every single night, no matter what. Even if it was only one word.

She typed, Storm coming. Love you. And she pressed send.

The little circle spun. And spun.

Then the siren went off.

It was the tornado siren, on the pole by the road. It was so loud Dorothy dropped her phone. Uncle Henry came running from the barn. Aunt Em was already pulling open the cellar door in the yard.

“Dorothy! Cellar! Run!”

Dorothy grabbed her phone off the porch. Then she stopped.

“Toto,” she said. “Where’s Toto?”

Toto was her dog. He was small and black, with silky hair and little black eyes that twinkled. He had been her mom’s dog first. He was the only thing from home that Dorothy had brought with her.

And he was hiding under her bed. He always hid under her bed when it thundered.

“Dorothy, leave him!”

But she was already back inside the house.

She found Toto right where she knew he would be. She dragged him out by his collar. He was shaking.

“It’s okay,” she said. “It’s okay, I’ve got you.”

She ran for the door. She was halfway across the kitchen when the house began to shake.

It was not like thunder. It was not like anything. It was a roar, like a train, like the whole sky was screaming. The windows burst. Dishes flew off the shelves.

And then the floor tipped.

Dorothy fell. She held onto Toto as hard as she could. The house was rising. She could feel it. Up, up, spinning slowly, like a ride at the fair. Through the broken window, she saw the farm fall away below her. The barn. The cellar door. The road.

Then there was nothing but gray cloud.

She did not know how long they flew. Minutes. Hours. The wind howled around the house. At some point, Toto stopped shaking and licked her face. At some point, Dorothy stopped screaming. At some point, impossibly, she fell asleep on the kitchen floor with her dog in her arms.

She woke up when the house landed.

It was a soft landing, really. A bump, and then nothing. Everything was still.

Sunlight was pouring in through the broken windows. Not gray Kansas light. Bright, warm, golden light.

Dorothy stood up slowly. She opened the front door.

She was not in Kansas.

The house had landed in the middle of a meadow so green it hurt to look at. There were tall trees heavy with fruit. Flowers in every color she had a name for, and some she didn’t. A little river, sparkling between green banks. Birds with bright feathers singing in the branches.

And standing in front of the house, staring at her, were four of the strangest people she had ever seen.

Three of them were men, about as tall as she was. They wore round blue hats that rose to a point. Little bells around the edges rang when they moved. Their coats were blue. Their boots were blue. Their faces were old and kind and very surprised.

The fourth was a little old woman with white hair. Her white dress sparkled with stars.

The old woman stepped forward. She bowed low.

“You are welcome, most noble sorceress, to the land of the Munchkins,” she said. “We are so grateful to you. You have killed the Wicked Witch of the East. You have set our people free.”

Dorothy stared at her.

“I’m sorry,” she said. “I think there’s been a mistake. I haven’t killed anybody.”

“Your house did, anyway,” the old woman said with a smile. She pointed. “See? There are her feet. Still sticking out from under that corner.”

Dorothy looked. She screamed.

Under the corner of the farmhouse, sticking out, were two feet. They wore striped socks. And on them was a pair of silver shoes, shining in the sun.

The old woman was the Good Witch of the North. She explained everything, very kindly, while Dorothy sat on the porch steps and tried not to throw up.

This was the Land of Oz. There were four witches. Two were good, and two were wicked. Dorothy’s house had just landed on one of the wicked ones.

As they watched, the feet under the house dried up in the sun and blew away like dust. Only the silver shoes were left.

The Good Witch picked them up and handed them to Dorothy.

“These are yours now,” she said. “There is some magic in them. But what it is, we never knew.”

“I don’t want magic,” Dorothy said. “I want to go home. To Kansas. My aunt and uncle will be so scared. Can you help me get home?”

The Good Witch and the Munchkins looked at each other. They shook their heads.

“Nobody here has ever heard of Kansas,” the Good Witch said. “Oz is cut off from the rest of the world by a great desert. Nobody can cross it and live. Only one person might be able to help you. The Great Wizard. He lives in the Emerald City, in the very center of Oz.”

“How do I get there?”

“You must walk. It is a long journey, through a country that is sometimes pleasant and sometimes dark and terrible.” The Good Witch pointed. “Follow the road of yellow brick. It will take you straight there.”

She leaned down and kissed Dorothy on the forehead. Where her lips touched, a small round shining mark was left.

“No one will dare harm a girl who has been kissed by the Witch of the North,” she said.

Then she spun around three times and vanished.

Dorothy sat on the steps for a long time. Toto sat next to her.

She took out her phone. One percent. No bars. Of course.

But there was something on the screen. A notification she had never seen before.

It said, Message delivered.

Her text to her mom had gone through. From here. From Oz.

And under it, as she watched, three little dots appeared. Someone was typing back.

Then the screen went black. The battery had died.`,
  },
];
