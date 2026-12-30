/* Câu nói mỗi ngày, phần bổ sung 31/12/2026. Nối vào CAU của danhngon.js, cùng quy tắc.
   themCau(tiền tố mã, tiếng, tác giả, nguồn hoặc hàm (chỗ) => nguồn, [[chỗ, câu, nghĩa, chủ đề]...], số bắt đầu). Chỉ thêm vào CUỐI mỗi nhóm để mã không đổi. */
function themCau(ma, tieng, ten, nguon, L, tu) { L.forEach((r, i) => CAU.push([ma + (i + (tu || 1)), tieng, r[1], r[2], ten, typeof nguon === 'function' ? nguon(r[0]) : nguon, r[3]])); }

themCau('lr', 'a', 'La Rochefoucauld', n => 'Châm ngôn, số ' + n + ', bản dịch Bund và Friswell', [
[30, 'We have more strength than will; and it is often merely for an excuse we say things are impossible.', 'Ta có nhiều sức hơn là ý chí. Nói việc này không thể, nhiều khi chỉ là cái cớ.', 'dl'],
[49, 'We are never so happy or so unhappy as we suppose.', 'Ta chẳng bao giờ hạnh phúc, hay bất hạnh, đến mức như ta tưởng.', 'bt'],
[89, 'Everyone blames his memory, no one blames his judgment.', 'Ai cũng trách trí nhớ của mình, chẳng ai trách óc phán đoán của mình.', 'cn'],
[25, 'We need greater virtues to sustain good than evil fortune.', 'Gánh vận may cần nhiều đức hơn là gánh vận rủi.', 'cn'],
[119, 'We become so accustomed to disguise ourselves to others that at last we are disguised to ourselves.', 'Ta quen che giấu mình trước người khác, đến nỗi cuối cùng che giấu cả với chính mình.', 'cn'],
[127, 'The true way to be deceived is to think oneself more knowing than others.', 'Cách chắc chắn để bị lừa là nghĩ mình khôn hơn người khác.', 'cn'],
[132, 'It is far easier to be wise for others than to be so for oneself.', 'Khôn ngoan giùm người khác dễ hơn nhiều so với khôn ngoan cho chính mình.', 'cn'],
[196, 'We easily forget those faults which are known only to ourselves.', 'Ta dễ quên những lỗi mà chỉ mình ta biết.', 'cn'],
[203, 'He is really wise who is nettled at nothing.', 'Người thật sự khôn ngoan là người không bực bội vì điều gì.', 'bt'],
[244, 'Sovereign ability consists in knowing the value of things.', 'Tài năng bậc nhất là biết giá trị của mọi điều.', 'hh'],
[250, 'True eloquence consists in saying all that should be, not all that could be said.', 'Hùng biện đích thực là nói đủ điều nên nói, chứ không phải mọi điều có thể nói.', 'nn'],
[276, 'Absence extinguishes small passions and increases great ones, as the wind will blow out a candle, and blow in a fire.', 'Xa cách dập tắt tình cảm nhỏ và thổi bùng tình cảm lớn, như gió làm tắt ngọn nến mà thổi bùng đám lửa.', 'nn'],
[314, 'The extreme delight we take in talking of ourselves should warn us that it is not shared by those who listen.', 'Ta thích nói về mình đến thế, thì nên biết rằng người nghe không thích như ta.', 'nn'],
[330, 'We pardon in the degree that we love.', 'Ta yêu đến đâu thì tha thứ được đến đó.', 'nn'],
[345, 'Opportunity makes us known to others, but more to ourselves.', 'Thời cơ cho người khác biết ta, và cho ta biết chính mình còn nhiều hơn.', 'cn'],
[357, 'Little minds are too much wounded by little things; great minds see all and are not even hurt.', 'Lòng hẹp thì đau vì chuyện nhỏ. Lòng rộng thấy hết mà không hề tổn thương.', 'bt'],
[376, 'Envy is destroyed by true friendship, flirtation by true love.', 'Tình bạn chân thật diệt lòng ghen tị, tình yêu chân thật diệt thói đùa bỡn.', 'nn'],
[61, 'The happiness or unhappiness of men depends no less upon their dispositions than their fortunes.', 'Người ta vui hay khổ là do tính mình, chẳng kém gì do vận mình.', 'bt'],
[31, 'If we had no faults we should not take so much pleasure in noting those of others.', 'Nếu mình không có lỗi, ta đã chẳng thích thú đến vậy khi soi lỗi người khác.', 'cn'],
[84, 'It is more disgraceful to distrust than to be deceived by our friends.', 'Nghi ngờ bạn mình còn đáng thẹn hơn là bị bạn lừa.', 'nn']]);

themCau('go', 'a', 'Goethe', n => 'Châm ngôn và suy ngẫm, số ' + n + ', bản dịch Bailey Saunders', [
[1, 'There is nothing worth thinking but it has been thought before; we must only try to think it again.', 'Điều gì đáng nghĩ thì đã có người nghĩ rồi. Ta chỉ cần thử nghĩ lại lần nữa.', 'hh'],
[2, 'How can a man come to know himself? Never by thinking, but by doing.', 'Làm sao để biết mình? Không phải bằng suy nghĩ, mà bằng việc làm.', 'dl'],
[3, 'But what is your duty? The claims of the day.', 'Bổn phận của bạn là gì? Là việc mà ngày hôm nay đòi hỏi.', 'tg'],
[20, 'It is a great error to take oneself for more than one is, or for less than one is worth.', 'Coi mình hơn cái mình có, hay kém cái mình đáng, đều là sai lầm lớn.', 'cn'],
[28, 'Love of truth shows itself in this, that a man knows how to find and value the good in everything.', 'Yêu chân lý là biết tìm ra và quý cái tốt trong mọi điều.', 'hh'],
[34, 'A man is really alive only when he delights in the good-will of others.', 'Người ta chỉ thật sự sống khi biết vui vì thiện ý của người khác.', 'nn'],
[40, 'The greatest piece of good fortune is that which corrects our deficiencies and redeems our mistakes.', 'May mắn lớn nhất là điều sửa được chỗ thiếu và chuộc được lỗi lầm của ta.', 'cn'],
[57, 'Work makes companionship.', 'Cùng làm việc thì thành bạn đồng hành.', 'nn'],
[81, 'What a man does not understand, he does not possess.', 'Điều mình không hiểu thì không phải của mình.', 'hh'],
[100, 'It is difficult to be just to the passing moment.', 'Thật khó để công bằng với khoảnh khắc đang trôi qua.', 'tg'],
[101, 'He is the happiest man who can set the end of his life in connection with the beginning.', 'Hạnh phúc nhất là người nối được đoạn cuối đời mình với đoạn đầu.', 'cn'],
[157, 'When you lose interest in anything, you also lose the memory for it.', 'Hết hứng thú với điều gì, bạn cũng thôi nhớ được điều ấy.', 'hh'],
[178, 'It is only when a man knows little, that he knows anything at all. With knowledge grows doubt.', 'Chỉ khi biết ít, người ta mới tưởng mình biết chắc. Càng hiểu nhiều, hoài nghi càng lớn.', 'hh'],
[179, 'The errors of a man are what make him really lovable.', 'Chính những lỗi lầm làm cho một người thật sự đáng yêu.', 'nn'],
[194, 'Hope is the second soul of the unhappy.', 'Hy vọng là linh hồn thứ hai của người bất hạnh.', 'dl'],
[210, 'A man must pay dear for his errors if he wishes to get rid of them, and even then he is lucky.', 'Muốn bỏ được sai lầm thì phải trả giá đắt, mà bỏ được đã là may.', 'cn'],
[264, 'A man’s manners are the mirror in which he shows his portrait.', 'Cách cư xử là tấm gương để mỗi người bày ra chân dung của mình.', 'nn'],
[268, 'No one is more of a slave than he who thinks himself free without being so.', 'Không ai nô lệ hơn kẻ tưởng mình tự do mà không phải vậy.', 'cn'],
[275, 'We generally take men to be more dangerous than they are.', 'Ta thường tưởng người khác nguy hiểm hơn họ vốn có.', 'nn'],
[278, 'Difficulties increase the nearer we come to our aim.', 'Càng đến gần đích, khó khăn càng nhiều.', 'kt'],
[279, 'Sowing is not so painful as reaping.', 'Gieo không vất vả bằng gặt.', 'kt']]);

themCau('em', 'a', 'Ralph Waldo Emerson', n => n, [
['Self-Reliance, 1841', 'Nothing is at last sacred but the integrity of your own mind.', 'Rốt cuộc chẳng có gì thiêng liêng ngoài sự chính trực của tâm trí bạn.', 'cn'],
['Self-Reliance, 1841', 'To be great is to be misunderstood.', 'Vĩ đại là chịu bị hiểu lầm.', 'dl'],
['Self-Reliance, 1841', 'A foolish consistency is the hobgoblin of little minds.', 'Sự nhất quán ngu ngốc là con ma ám những đầu óc nhỏ hẹp.', 'hh'],
['History, 1841', 'Nature is a mutable cloud which is always and never the same.', 'Thiên nhiên là đám mây luôn đổi, lúc nào cũng là nó mà chẳng bao giờ giống nó.', 'cn'],
['Compensation, 1841', 'Every sweet hath its sour; every evil its good.', 'Cái ngọt nào cũng có vị chua, điều dở nào cũng có mặt hay.', 'bt'],
['Compensation, 1841', 'For every grain of wit there is a grain of folly.', 'Cứ một hạt khôn lại có một hạt dại.', 'cn'],
['Compensation, 1841', 'Cause and effect, means and ends, seed and fruit, cannot be severed.', 'Nhân và quả, phương tiện và mục đích, hạt và trái, không thể tách rời.', 'cn'],
['Compensation, 1841', 'The world globes itself in a drop of dew.', 'Cả thế giới thu tròn trong một giọt sương.', 'cn'],
['Society and Solitude, 1870', 'A scholar is a candle which the love and desire of all men will light.', 'Người học là ngọn nến, được thắp lên bằng lòng yêu mến và khát khao của mọi người.', 'hh']], 8);

themCau('bc', 'a', 'Francis Bacon', n => 'Tiểu luận “' + n + '”, 1625', [
['Of Death', 'Men fear death, as children fear to go in the dark.', 'Người lớn sợ chết như trẻ con sợ đi trong bóng tối.', 'cn'],
['Of Travel', 'Travel, in the younger sort, is a part of education, in the elder, a part of experience.', 'Với người trẻ, đi xa là một phần của việc học. Với người lớn tuổi, đó là một phần của trải nghiệm.', 'hh'],
['Of Envy', 'A man that hath no virtue in himself, ever envieth virtue in others.', 'Kẻ không có đức nơi mình thì luôn ghen tị với đức của người khác.', 'cn'],
['Of Great Place', 'But power to do good, is the true and lawful end of aspiring.', 'Có sức để làm điều tốt mới là mục đích chính đáng của lòng cầu tiến.', 'dl'],
['Of Seditions and Troubles', 'And money is like muck, not good except it be spread.', 'Tiền như phân bón, chỉ tốt khi được rải ra.', 'nn'],
['Of Delays', 'There is surely no greater wisdom, than well to time the beginnings, and onsets, of things.', 'Không khôn ngoan nào lớn hơn là biết chọn đúng lúc để bắt đầu.', 'tg'],
['Of Counsel', 'The greatest trust, between man and man, is the trust of giving counsel.', 'Niềm tin lớn nhất giữa người với người là tin nhau để khuyên nhau.', 'nn']]);

themCau('sn', 'a', 'Seneca', n => 'Đời người ngắn ngủi, chương ' + n + ', bản dịch Aubrey Stewart', [
[1, 'We do not receive a short life, but we make it a short one, and we are not poor in days, but wasteful of them.', 'Đời ta nhận được không ngắn, chính ta làm cho nó ngắn. Ta không nghèo ngày tháng, ta chỉ phung phí.', 'tg'],
[2, 'Life is long enough, if you know how to use it.', 'Đời đủ dài, nếu bạn biết dùng.', 'tg'],
[3, 'You fear everything, like mortals as you are, and yet you desire everything as if you were immortals.', 'Bạn sợ mọi thứ như kẻ sẽ chết, mà lại ham mọi thứ như thể mình bất tử.', 'cn'],
[3, 'How late it is to begin life just when we have to be leaving it!', 'Muộn biết bao khi đến lúc phải rời cuộc đời mới bắt đầu sống!', 'tg'],
[9, 'Everything future is uncertain: live now straightaway.', 'Mọi điều ở tương lai đều không chắc, hãy sống ngay bây giờ.', 'tg'],
[7, 'Such a man has not lived long, but has only been long alive.', 'Người như thế không phải đã sống lâu, chỉ là đã tồn tại lâu.', 'cn'],
[17, 'Everything for which we are dependent on chance is uncertain.', 'Điều gì phải trông vào may rủi thì điều đó bấp bênh.', 'bt']]);

themCau('gr', 'a', 'Baltasar Gracián', n => 'Nghệ thuật xử thế, số ' + n + ', bản dịch Joseph Jacobs', [
[111, 'There is no magic like a good turn.', 'Không phép màu nào bằng một việc tốt làm cho người khác.', 'nn'],
[105, 'Brevity flatters and does better business.', 'Nói ngắn vừa đẹp lòng người, vừa được việc.', 'nn'],
[106, 'The more you seek esteem the less you obtain it, for it depends on the opinion of others.', 'Càng tìm sự nể trọng càng ít được, vì nó nằm trong ý người khác.', 'bt'],
[107, 'Self-satisfaction arises mostly from ignorance.', 'Tự mãn phần lớn do không biết mà ra.', 'hh'],
[113, 'In prosperity favours are cheap and friends are many.', 'Lúc phát đạt, ơn huệ thì rẻ và bạn bè thì đông.', 'nn'],
[125, 'Be careful then to avoid being a registrar of faults.', 'Hãy cẩn thận, đừng làm người ghi sổ lỗi của thiên hạ.', 'nn'],
[129, 'To complain always brings discredit.', 'Than vãn chỉ làm mình mất giá.', 'bt'],
[146, 'Truth always lags last, limping along on the arm of Time.', 'Sự thật luôn đến sau cùng, tập tễnh vịn tay Thời Gian.', 'tg'],
[147, 'Even the most surpassing intellect should find a place for friendly counsel.', 'Trí tuệ xuất chúng đến đâu cũng nên chừa chỗ cho lời khuyên của bạn bè.', 'hh'],
[140, 'There is nothing that has no good in it, especially in books, as giving food for thought.', 'Chẳng có gì mà không có mặt hay, nhất là sách, vì sách cho ta điều để nghĩ.', 'hh']]);

themCau('gi', 'a', 'Kahlil Gibran', 'The Prophet, 1923', [
[0, 'Your joy is your sorrow unmasked.', 'Niềm vui của bạn là nỗi buồn đã bỏ mặt nạ.', 'cn'],
[0, 'Love gives naught but itself and takes naught but from itself.', 'Tình yêu không cho gì ngoài chính nó, không nhận gì ngoài từ chính nó.', 'nn'],
[0, 'Let there be spaces in your togetherness.', 'Hãy để những khoảng trống trong sự gần gũi của hai người.', 'nn'],
[0, 'Your children are not your children. They are the sons and daughters of Life’s longing for itself.', 'Con cái bạn không phải của bạn. Chúng là con của nỗi khát khao mà Sự Sống dành cho chính nó.', 'nn'],
[0, 'You may give them your love but not your thoughts, for they have their own thoughts.', 'Bạn có thể cho con tình yêu, nhưng đừng áp suy nghĩ của mình, vì con có suy nghĩ riêng.', 'nn'],
[0, 'There are those who give with joy, and that joy is their reward.', 'Có người cho đi trong niềm vui, và niềm vui ấy là phần thưởng của họ.', 'nn'],
[0, 'Your friend is your needs answered.', 'Bạn hiền là điều bạn cần đã được đáp lại.', 'nn'],
[0, 'Your house shall be not an anchor but a mast.', 'Ngôi nhà của bạn đừng là mỏ neo, hãy là cột buồm.', 'dl'],
[0, 'Your daily life is your temple and your religion.', 'Đời sống hằng ngày là ngôi đền và là tôn giáo của bạn.', 'cn'],
[0, 'Life and death are one, even as the river and the sea are one.', 'Sống và chết là một, như sông với biển là một.', 'cn'],
[0, 'Beauty is eternity gazing at itself in a mirror.', 'Cái đẹp là vĩnh cửu đang ngắm mình trong gương.', 'cn'],
[0, 'Say not, “I have found the truth,” but rather, “I have found a truth.”', 'Đừng nói “tôi đã tìm ra chân lý”, hãy nói “tôi đã tìm ra một chân lý”.', 'hh']], 8);
themCau('sf', 'a', 'Kahlil Gibran', 'Sand and Foam, 1926', [
[0, 'Friendship is always a sweet responsibility, never an opportunity.', 'Tình bạn luôn là một trách nhiệm ngọt ngào, không bao giờ là cơ hội để trục lợi.', 'nn'],
[0, 'Forgetfulness is a form of freedom.', 'Quên cũng là một dạng tự do.', 'bt'],
[0, 'Remembrance is a form of meeting.', 'Nhớ nhau cũng là một cách gặp nhau.', 'nn'],
[0, 'Every seed is a longing.', 'Mỗi hạt giống là một nỗi khát khao.', 'dl'],
[0, 'A disagreement may be the shortest cut between two minds.', 'Bất đồng có khi là con đường ngắn nhất nối hai suy nghĩ.', 'nn'],
[0, 'A root is a flower that disdains fame.', 'Rễ cây là bông hoa không màng danh tiếng.', 'cn'],
[0, 'Sadness is but a wall between two gardens.', 'Nỗi buồn chỉ là bức tường giữa hai khu vườn.', 'bt'],
[0, 'An exaggeration is a truth that has lost its temper.', 'Lời phóng đại là một sự thật đang nổi nóng.', 'cn'],
[0, 'You cannot laugh and be unkind at the same time.', 'Bạn không thể vừa cười vui vừa ác ý.', 'nn'],
[0, 'Only great sorrow or great joy can reveal your truth.', 'Chỉ nỗi buồn lớn hoặc niềm vui lớn mới cho thấy con người thật của bạn.', 'cn'],
[0, 'Trickery succeeds sometimes, but it always commits suicide.', 'Mưu gian đôi khi thắng, nhưng luôn tự hại mình.', 'cn'],
[0, 'Poetry is wisdom that enchants the heart.', 'Thơ là trí tuệ làm say lòng người.', 'hh']]);

themCau('tw', 'a', 'Mark Twain', 'Following the Equator, 1897', [
[0, 'When in doubt, tell the truth.', 'Khi phân vân, hãy nói sự thật.', 'cn'],
[0, 'Truth is the most valuable thing we have. Let us economize it.', 'Sự thật là thứ quý nhất ta có. Hãy dùng nó cho tiết kiệm.', 'cn'],
[0, 'It is more trouble to make a maxim than it is to do right.', 'Đặt ra một câu châm ngôn còn mệt hơn làm điều đúng.', 'dl'],
[0, 'Be careless in your dress if you must, but keep a tidy soul.', 'Áo quần có xuề xòa cũng được, nhưng hãy giữ tâm hồn gọn gàng.', 'cn'],
[0, 'Wrinkles should merely indicate where smiles have been.', 'Nếp nhăn chỉ nên là dấu của những nụ cười đã qua.', 'tg'],
[0, 'Don’t part with your illusions. When they are gone you may still exist but you have ceased to live.', 'Đừng từ bỏ mộng tưởng. Mất chúng, bạn vẫn tồn tại nhưng đã thôi sống.', 'dl'],
[0, 'Make it a point to do something every day that you don’t want to do.', 'Hãy đặt ra lệ, mỗi ngày làm một việc mình không muốn làm.', 'kt'],
[0, 'Grief can take care of itself; but to get the full value of a joy you must have somebody to divide it with.', 'Nỗi buồn tự lo được. Còn niềm vui, muốn trọn vẹn thì phải có người chia sẻ.', 'nn']], 2);

themCau('ja', 'a', 'James Allen', 'As a Man Thinketh, 1903', [
[0, 'A man is literally what he thinks, his character being the complete sum of all his thoughts.', 'Người ta chính là điều mình nghĩ. Tính cách là tổng của mọi suy nghĩ.', 'cn'],
[0, 'Circumstance does not make the man; it reveals him to himself.', 'Hoàn cảnh không làm nên con người, nó cho người ta thấy chính mình.', 'cn'],
[0, 'Men do not attract that which they want, but that which they are.', 'Người ta không thu hút điều mình muốn, mà thu hút điều giống với mình.', 'cn'],
[0, 'Men are anxious to improve their circumstances, but are unwilling to improve themselves.', 'Ai cũng nóng lòng cải thiện hoàn cảnh, nhưng lại ngại cải thiện chính mình.', 'dl'],
[0, 'The body is the servant of the mind.', 'Thân thể là người hầu của tâm trí.', 'bt'],
[0, 'Clean thoughts make clean habits.', 'Suy nghĩ trong sạch tạo nên thói quen trong sạch.', 'cn'],
[0, 'Until thought is linked with purpose there is no intelligent accomplishment.', 'Khi suy nghĩ chưa gắn với mục đích thì chưa có thành tựu nào đáng kể.', 'dl'],
[0, 'Thoughts of doubt and fear never accomplished anything, and never can.', 'Suy nghĩ ngờ vực và sợ hãi chưa bao giờ làm nên việc gì, và sẽ không bao giờ.', 'dl'],
[0, 'The dreamers are the saviours of the world.', 'Những người biết mơ là người cứu thế giới.', 'dl'],
[0, 'Dream lofty dreams, and as you dream, so shall you become.', 'Hãy mơ những giấc mơ cao đẹp. Bạn mơ thế nào sẽ trở thành thế ấy.', 'dl']]);

themCau('dh', 'a', 'Kinh Pháp Cú', n => 'Kệ ' + n + ', bản tiếng Anh của Max Müller', [
[14, 'As rain does not break through a well-thatched house, passion will not break through a well-reflecting mind.', 'Mưa không dột vào ngôi nhà lợp kỹ, dục vọng không lọt vào tâm khéo tu.', 'bt'],
[66, 'Fools of little understanding have themselves for their greatest enemies.', 'Kẻ ngu thiếu trí tự làm kẻ thù lớn nhất của mình.', 'cn'],
[133, 'Do not speak harshly to anybody; those who are spoken to will answer thee in the same way.', 'Đừng nói lời cay nghiệt với ai, người nghe sẽ đáp lại bạn y như vậy.', 'nn'],
[160, 'Self is the lord of self, who else could be the lord?', 'Chính mình là chủ của mình, còn ai khác làm chủ được?', 'cn'],
[183, 'Not to commit any sin, to do good, and to purify one’s mind, that is the teaching of all the Awakened.', 'Không làm điều ác, làm điều lành, giữ tâm trong sạch. Đó là lời dạy của chư Phật.', 'cn'],
[224, 'Speak the truth, do not yield to anger; give, if thou art asked for little.', 'Nói lời thật, đừng để cơn giận thắng, ai xin chút ít thì hãy cho.', 'nn'],
[276, 'You yourself must make an effort. The Tathagatas (Buddhas) are only preachers.', 'Bạn phải tự mình nỗ lực. Các đấng Như Lai chỉ là người chỉ đường.', 'kt'],
[282, 'Through zeal knowledge is gotten, through lack of zeal knowledge is lost.', 'Chuyên cần thì trí tuệ sinh, lười biếng thì trí tuệ mất.', 'hh'],
[290, 'If by leaving a small pleasure one sees a great pleasure, let a wise man leave the small pleasure, and look to the great.', 'Nếu bỏ niềm vui nhỏ mà thấy được niềm vui lớn, người trí nên bỏ cái nhỏ để hướng tới cái lớn.', 'bt'],
[314, 'An evil deed is better left undone, for a man repents of it afterwards.', 'Việc ác tốt hơn là đừng làm, vì làm rồi sẽ hối.', 'cn']], 7);

themCau('ma', 'a', 'Marcus Aurelius', n => 'Meditations, quyển ' + n + ', bản dịch George Long', [
[4, 'The universe is transformation: life is opinion.', 'Vũ trụ là biến đổi, cuộc sống là cách ta nhìn.', 'cn'],
[5, 'Nothing happens to any man which he is not formed by nature to bear.', 'Không điều gì xảy đến với ai mà người ấy không được sinh ra đủ sức để chịu.', 'dl'],
[6, 'I seek the truth by which no man was ever injured.', 'Tôi tìm sự thật, điều chưa từng làm hại ai.', 'hh'],
[6, 'That which is not good for the swarm, neither is it good for the bee.', 'Điều không tốt cho cả đàn thì cũng không tốt cho con ong.', 'nn'],
[7, 'Be not ashamed to be helped.', 'Đừng xấu hổ khi được người khác giúp.', 'nn'],
[7, 'Let not future things disturb thee, for thou wilt come to them, if it shall be necessary, having with thee the same reason which now thou usest for present things.', 'Đừng để chuyện tương lai làm bạn rối. Nếu phải gặp, bạn sẽ gặp nó với cùng lý trí đang dùng cho hiện tại.', 'bt'],
[6, 'Adapt thyself to the things with which thy lot has been cast.', 'Hãy thích nghi với những gì số phận đã đặt cạnh mình.', 'bt']], 9);

themCau('ps', 'a', 'Publilius Syrus', 'Châm ngôn, bản dịch Darius Lyman, 1856', [
[0, 'As men, we are all equal in the presence of death.', 'Là người, ai cũng bình đẳng trước cái chết.', 'cn'],
[0, 'The evil you do to others you may expect in return.', 'Điều ác bạn làm cho người, hãy chờ nó quay lại.', 'nn'],
[0, 'Receive an injury rather than do one.', 'Thà chịu một điều hại còn hơn gây ra nó.', 'nn'],
[0, 'To do two things at once is to do neither.', 'Làm hai việc cùng lúc là chẳng làm việc nào.', 'kt'],
[0, 'The loss of a friend is the greatest of losses.', 'Mất một người bạn là mất mát lớn nhất.', 'nn'],
[0, 'A wise man rules his passions, a fool obeys them.', 'Người khôn làm chủ dục vọng, kẻ dại vâng lời nó.', 'bt'],
[0, 'Audacity augments courage; hesitation, fear.', 'Dám làm thì thêm can đảm, chần chừ thì thêm sợ hãi.', 'dl'],
[0, 'We must master our good fortune, or it will master us.', 'Ta phải làm chủ vận may, nếu không nó sẽ làm chủ ta.', 'cn'],
[0, 'Consult your conscience, rather than popular opinion.', 'Hãy hỏi lương tâm mình, đừng hỏi dư luận.', 'cn'],
[0, 'Man’s most prudent counselor is time.', 'Người cố vấn thận trọng nhất của con người là thời gian.', 'tg'],
[0, 'Patience is a remedy for every sorrow.', 'Kiên nhẫn là phương thuốc cho mọi nỗi buồn.', 'kt'],
[0, 'Reflect on every thing you hear, but believe only on proof.', 'Nghe gì cũng nên nghĩ, nhưng chỉ tin khi có bằng chứng.', 'hh'],
[0, 'The less a mortal desires, the less he needs.', 'Càng ít ham muốn, càng ít thiếu thốn.', 'bt'],
[0, 'The wise man corrects his own errors by observing those of others.', 'Người khôn nhìn lỗi của người mà sửa lỗi của mình.', 'hh'],
[0, 'Practice is the best of all instructors.', 'Thực hành là người thầy giỏi nhất.', 'hh'],
[0, 'Patience and fortitude create their own happiness.', 'Kiên nhẫn và nghị lực tự tạo ra hạnh phúc của mình.', 'kt']]);

themCau('ta', 'a', 'Rabindranath Tagore', n => 'Stray Birds, bài ' + n, [
[4, 'It is the tears of the earth that keep her smiles in bloom.', 'Chính nước mắt của đất giữ cho nụ cười của đất nở hoa.', 'cn'],
[15, 'Do not seat your love upon a precipice because it is high.', 'Đừng đặt tình yêu lên bờ vực chỉ vì nơi ấy cao.', 'nn'],
[20, 'I cannot choose the best. The best chooses me.', 'Tôi không chọn được điều tốt nhất. Điều tốt nhất chọn tôi.', 'bt'],
[35, 'The bird wishes it were a cloud. The cloud wishes it were a bird.', 'Chim ước mình là mây. Mây ước mình là chim.', 'bt'],
[45, 'He has made his weapons his gods. When his weapons win he is defeated himself.', 'Kẻ coi vũ khí là thần thánh, khi vũ khí thắng thì chính kẻ ấy đã bại.', 'cn'],
[65, 'Tiny grass, your steps are small, but you possess the earth under your tread.', 'Hỡi ngọn cỏ nhỏ, bước chân ngươi bé, nhưng cả mặt đất nằm dưới chân ngươi.', 'kt'],
[68, 'Wrong cannot afford defeat but Right can.', 'Cái sai không chịu nổi thất bại, còn lẽ phải thì chịu được.', 'cn'],
[75, 'We read the world wrong and say that it deceives us.', 'Ta đọc sai cuộc đời rồi bảo rằng đời lừa dối ta.', 'cn'],
[102, 'Do not linger to gather flowers to keep them, but walk on, for flowers will keep themselves blooming all your way.', 'Đừng nán lại hái hoa để giữ, hãy bước tiếp, vì hoa sẽ còn nở suốt dọc đường.', 'dl'],
[155, 'Silence will carry your voice like the nest that holds the sleeping birds.', 'Sự im lặng sẽ mang tiếng bạn, như chiếc tổ ôm những con chim đang ngủ.', 'bt'],
[167, 'The world has kissed my soul with its pain, asking for its return in songs.', 'Đời hôn lên hồn tôi bằng nỗi đau, và xin tôi trả lại bằng tiếng hát.', 'cn'],
[184, 'He who is too busy doing good finds no time to be good.', 'Người quá bận làm việc tốt chẳng còn thì giờ để là người tốt.', 'cn'],
[193, 'A mind all logic is like a knife all blade. It makes the hand bleed that uses it.', 'Đầu óc chỉ toàn lý lẽ như con dao toàn lưỡi, làm chảy máu bàn tay cầm nó.', 'hh'],
[219, 'Men are cruel, but Man is kind.', 'Người đời thì tàn nhẫn, nhưng Con Người thì nhân hậu.', 'nn'],
[230, 'Let him only see the thorns who has eyes to see the rose.', 'Chỉ ai có mắt thấy hoa hồng thì hãy nhìn gai.', 'bt'],
[258, 'The false can never grow into truth by growing in power.', 'Điều dối trá có thêm quyền lực cũng không thành sự thật.', 'cn']], 9);

themCau('fr', 'a', 'Benjamin Franklin', n => n || 'The Way to Wealth, 1758', [
[0, 'Diligence is the mother of good luck.', 'Siêng năng là mẹ của may mắn.', 'kt'],
[0, 'Constant dropping wears away stones.', 'Nước nhỏ mãi cũng mòn đá.', 'kt'],
[0, 'The cat in gloves catches no mice.', 'Mèo đeo găng thì không bắt được chuột.', 'dl'],
[0, 'Drive thy business, let not that drive thee.', 'Hãy điều khiển công việc, đừng để công việc điều khiển bạn.', 'tg'],
[0, 'Employ thy time well, if thou meanest to gain leisure.', 'Muốn có lúc nhàn, hãy dùng thời gian cho khéo.', 'tg'],
[0, 'Experience keeps a dear school, but fools will learn in no other.', 'Trường của kinh nghiệm học phí rất đắt, mà kẻ dại thì chỉ chịu học ở đó.', 'hh'],
[0, 'A ploughman on his legs is higher than a gentleman on his knees.', 'Người cày ruộng đứng thẳng cao hơn quý ông quỳ gối.', 'cn'],
[0, 'Want of care does us more damage than want of knowledge.', 'Thiếu cẩn thận hại ta nhiều hơn thiếu hiểu biết.', 'cn'],
[0, 'Industry pays debts, while despair increaseth them.', 'Siêng năng trả được nợ, tuyệt vọng làm nợ thêm.', 'kt'],
['Poor Richard, 1743', 'The sleeping Fox catches no poultry. Up! up!', 'Cáo ngủ thì chẳng bắt được gà. Dậy đi, dậy đi!', 'dl']], 7);

themCau('pa', 'a', 'Blaise Pascal', n => 'Pensées, số ' + n + ', bản dịch W. F. Trotter', [
[66, 'One must know oneself.', 'Người ta phải biết chính mình.', 'cn'],
[97, 'The most important affair in life is the choice of a calling; chance decides it.', 'Việc quan trọng nhất đời là chọn nghề, vậy mà sự tình cờ lại quyết định.', 'cn'],
[122, 'Time heals griefs and quarrels, for we change and are no longer the same persons.', 'Thời gian chữa lành nỗi buồn và chuyện cãi vã, vì ta thay đổi và không còn là người cũ.', 'tg'],
[129, 'Our nature consists in motion; complete rest is death.', 'Bản tính ta là vận động. Nghỉ hoàn toàn là chết.', 'dl'],
[136, 'A mere trifle consoles us, for a mere trifle distresses us.', 'Một chuyện nhỏ đủ an ủi ta, vì một chuyện nhỏ cũng đủ làm ta buồn.', 'bt']], 2);

themCau('la', 'a', 'Lão Tử', n => 'Đạo Đức Kinh, chương ' + n + ', bản tiếng Anh của James Legge', [
[9, 'It is better to leave a vessel unfilled, than to attempt to carry it when it is full.', 'Thà để chiếc bình còn vơi, hơn là cố bưng khi nó đã đầy.', 'bt'],
[26, 'Gravity is the root of lightness; stillness, the ruler of movement.', 'Nặng là gốc của nhẹ, tĩnh là chủ của động.', 'bt'],
[43, 'The softest thing in the world dashes against and overcomes the hardest.', 'Cái mềm nhất trong thiên hạ thắng được cái cứng nhất.', 'kt'],
[66, 'Because he does not strive, no one finds it possible to strive with him.', 'Vì người ấy không tranh, nên chẳng ai tranh được với người ấy.', 'bt'],
[78, 'Words that are strictly true seem to be paradoxical.', 'Lời thật nghe như ngược đời.', 'cn']]);

themCau('ni', 'a', 'Friedrich Nietzsche', n => 'Buổi hoàng hôn của những thần tượng, châm ngôn ' + n + ', bản dịch Ludovici', [
[8, 'That which does not kill me, makes me stronger.', 'Điều gì không giết được tôi thì làm tôi mạnh hơn.', 'dl'],
[9, 'Help thyself, then everyone will help thee.', 'Hãy tự giúp mình, rồi ai cũng sẽ giúp bạn.', 'dl'],
[12, 'If a man knows the wherefore of his existence, then the manner of it can take care of itself.', 'Ai biết mình sống vì điều gì thì sống thế nào rồi cũng thu xếp được.', 'cn'],
[33, 'Without music life would be a mistake.', 'Không có âm nhạc, cuộc đời hẳn là một sai lầm.', 'bt'],
[34, 'Only those thoughts that come by walking have any value.', 'Chỉ những ý nghĩ đến trong lúc bước đi mới có giá trị.', 'hh']]);
themCau('ro', 'a', 'Theodore Roosevelt', n => n, [
['The Strenuous Life, 1899', 'Bodily vigor is good, and vigor of intellect is even better, but far above both is character.', 'Thân thể khỏe là tốt, trí óc khỏe còn tốt hơn, nhưng cao hơn cả hai là nhân cách.', 'cn'],
['Diễn văn tại Lincoln, Nebraska, 1917', 'Nine-tenths of wisdom is being wise in time!', 'Chín phần mười của khôn ngoan là khôn đúng lúc!', 'tg']], 2);

/* Hán Việt */
themCau('kt', 'h', 'Khổng Tử', n => 'Luận Ngữ, thiên ' + n, [
[1, 'Học nhi thời tập chi, bất diệc duyệt hồ?', 'Học rồi thường luyện tập, chẳng phải vui sao?', 'hh'],
[1, 'Bất hoạn nhân chi bất kỷ tri, hoạn bất tri nhân dã.', 'Đừng lo người không biết mình, hãy lo mình không biết người.', 'nn'],
[1, 'Quá tắc vật đạn cải.', 'Có lỗi thì đừng ngại sửa.', 'cn'],
[2, 'Ôn cố nhi tri tân, khả dĩ vi sư hĩ.', 'Ôn điều cũ mà biết thêm điều mới thì có thể làm thầy.', 'hh'],
[2, 'Tri chi vi tri chi, bất tri vi bất tri, thị tri dã.', 'Biết thì nói biết, không biết thì nói không biết, ấy là biết.', 'hh'],
[4, 'Đức bất cô, tất hữu lân.', 'Người có đức không cô độc, ắt có láng giềng.', 'nn'],
[4, 'Quân tử dục nột ư ngôn nhi mẫn ư hành.', 'Người quân tử muốn chậm ở lời nói mà nhanh ở việc làm.', 'dl'],
[4, 'Triêu văn đạo, tịch tử khả hĩ.', 'Sáng được nghe đạo, chiều chết cũng cam lòng.', 'cn'],
[5, 'Mẫn nhi hiếu học, bất sỉ hạ vấn.', 'Sáng dạ mà ham học, không thẹn khi hỏi người dưới.', 'hh'],
[6, 'Tri chi giả bất như hiếu chi giả, hiếu chi giả bất như lạc chi giả.', 'Biết không bằng thích, thích không bằng vui với nó.', 'hh'],
[7, 'Quân tử thản đãng đãng, tiểu nhân trường thích thích.', 'Người quân tử lòng thanh thản rộng rãi, kẻ tiểu nhân lúc nào cũng lo âu.', 'bt'],
[9, 'Thệ giả như tư phù, bất xả trú dạ.', 'Trôi đi mãi như thế này sao, ngày đêm không nghỉ. (nói khi đứng bên dòng sông)', 'tg'],
[9, 'Tam quân khả đoạt soái dã, thất phu bất khả đoạt chí dã.', 'Ba quân có thể bị cướp mất chủ tướng, một người thường không ai cướp được chí.', 'kt'],
[9, 'Tuế hàn, nhiên hậu tri tùng bách chi hậu điêu dã.', 'Trời rét mới biết cây tùng, cây bách rụng lá sau cùng.', 'kt'],
[9, 'Trí giả bất hoặc, nhân giả bất ưu, dũng giả bất cụ.', 'Người trí không ngờ vực, người nhân không lo buồn, người dũng không sợ hãi.', 'dl'],
[12, 'Quân tử thành nhân chi mỹ, bất thành nhân chi ác.', 'Người quân tử giúp người làm nên điều tốt, không giúp người làm điều xấu.', 'nn'],
[13, 'Dục tốc tắc bất đạt, kiến tiểu lợi tắc đại sự bất thành.', 'Muốn nhanh thì không tới, ham lợi nhỏ thì việc lớn không thành.', 'kt'],
[13, 'Quân tử hòa nhi bất đồng, tiểu nhân đồng nhi bất hòa.', 'Người quân tử hòa hợp mà không a dua, kẻ tiểu nhân a dua mà không hòa hợp.', 'nn'],
[15, 'Nhân vô viễn lự, tất hữu cận ưu.', 'Người không lo xa ắt có buồn gần.', 'cn'],
[15, 'Quá nhi bất cải, thị vị quá hĩ.', 'Có lỗi mà không sửa, đó mới thật là lỗi.', 'cn'],
[15, 'Công dục thiện kỳ sự, tất tiên lợi kỳ khí.', 'Người thợ muốn làm tốt việc, trước hết phải mài sắc dụng cụ.', 'dl'],
[15, 'Quân tử cầu chư kỷ, tiểu nhân cầu chư nhân.', 'Người quân tử đòi hỏi ở mình, kẻ tiểu nhân đòi hỏi ở người.', 'cn'],
[15, 'Cung tự hậu nhi bạc trách ư nhân, tắc viễn oán hĩ.', 'Nghiêm với mình, nhẹ trách người, thì tránh xa được oán hận.', 'nn'],
[15, 'Tiểu bất nhẫn, tắc loạn đại mưu.', 'Việc nhỏ không nhịn được thì hỏng việc lớn.', 'kt']], 5);
themCau('lt', 'h', 'Lão Tử', n => 'Đạo Đức Kinh, chương ' + n, [
[81, 'Tín ngôn bất mỹ, mỹ ngôn bất tín.', 'Lời thật không đẹp, lời đẹp không thật.', 'cn'],
[36, 'Nhu nhược thắng cương cường.', 'Mềm yếu thắng cứng mạnh.', 'bt'],
[64, 'Thận chung như thủy, tắc vô bại sự.', 'Lúc cuối vẫn cẩn thận như lúc đầu thì không hỏng việc.', 'kt'],
[73, 'Thiên võng khôi khôi, sơ nhi bất thất.', 'Lưới trời lồng lộng, thưa mà chẳng lọt.', 'cn'],
[56, 'Tri giả bất ngôn, ngôn giả bất tri.', 'Người biết thì không nói, người nói thì không biết.', 'cn'],
[41, 'Đại khí vãn thành.', 'Đồ lớn thì thành muộn.', 'kt'],
[63, 'Khinh nặc tất quả tín.', 'Hứa dễ dàng thì ắt ít giữ lời.', 'nn'],
[46, 'Họa mạc đại ư bất tri túc.', 'Không họa nào lớn bằng không biết đủ.', 'bt']], 8);
themCau('mt', 'h', 'Mạnh Tử', n => 'Sách Mạnh Tử, thiên ' + n, [
['Cáo Tử hạ', 'Sinh ư ưu hoạn nhi tử ư an lạc.', 'Sống được nhờ lo nghĩ gian nan, chết đi vì yên vui hưởng thụ.', 'kt'],
['Công Tôn Sửu hạ', 'Thiên thời bất như địa lợi, địa lợi bất như nhân hòa.', 'Thời trời không bằng thế đất, thế đất không bằng lòng người hòa thuận.', 'nn'],
['Đằng Văn Công hạ', 'Phú quý bất năng dâm, bần tiện bất năng di, uy vũ bất năng khuất.', 'Giàu sang không làm hư hỏng, nghèo hèn không làm đổi lòng, uy lực không làm khuất phục.', 'dl'],
['Tận Tâm hạ', 'Tận tín thư, tắc bất như vô thư.', 'Tin hết vào sách thì thà không có sách.', 'hh'],
['Ly Lâu hạ', 'Ái nhân giả, nhân hằng ái chi; kính nhân giả, nhân hằng kính chi.', 'Yêu người thì người luôn yêu lại, kính người thì người luôn kính lại.', 'nn'],
['Lương Huệ Vương thượng', 'Lão ngô lão, dĩ cập nhân chi lão.', 'Kính người già nhà mình, rồi kính cả người già nhà người.', 'nn']]);
themCau('tt', 'h', 'Tuân Tử', 'Thiên Khuyến học', [
[0, 'Bất tích khuể bộ, vô dĩ chí thiên lý.', 'Không góp từng nửa bước thì không đi tới ngàn dặm.', 'kt'],
[0, 'Khiết nhi bất xả, kim thạch khả lũ.', 'Chạm khắc không ngừng thì vàng đá cũng khắc được.', 'kt']]);
themCau('lk', 'h', 'Lễ Ký', n => n, [
['Thiên Học ký', 'Ngọc bất trác, bất thành khí; nhân bất học, bất tri đạo.', 'Ngọc không mài không thành đồ quý, người không học không biết đạo lý.', 'hh'],
['Thiên Học ký', 'Giáo học tương trưởng.', 'Dạy và học cùng giúp nhau tiến bộ.', 'hh'],
['Đại Học', 'Cẩu nhật tân, nhật nhật tân, hựu nhật tân.', 'Nếu một ngày đổi mới được thì ngày ngày đổi mới, lại mới thêm nữa.', 'dl'],
['Trung Dung', 'Bác học chi, thẩm vấn chi, thận tư chi, minh biện chi, đốc hành chi.', 'Học cho rộng, hỏi cho kỹ, nghĩ cho cẩn thận, phân biệt cho rõ, làm cho hết lòng.', 'hh']]);
themCau('vh', 'h', 'Vạn Hạnh Thiền sư', 'Thị đệ tử', [[0, 'Nhậm vận thịnh suy vô bố úy\nThịnh suy như lộ thảo đầu phô', 'Mặc cuộc thịnh suy, đừng sợ hãi. Thịnh suy chỉ như giọt sương trên đầu ngọn cỏ.', 'bt']]);
themCau('nn', 'h', 'Trần Nhân Tông', 'Cư trần lạc đạo phú', [[0, 'Cư trần lạc đạo thả tùy duyên\nCơ tắc xan hề khốn tắc miên', 'Ở đời vui đạo, cứ tùy duyên. Đói thì ăn, mệt thì ngủ.', 'bt']]);

/* Người Việt */
themCau('nd', 'v', 'Nguyễn Du', 'Truyện Kiều', [
[0, 'Trăm năm trong cõi người ta\nChữ tài chữ mệnh khéo là ghét nhau', '', 'cn'],
[0, 'Trải qua một cuộc bể dâu\nNhững điều trông thấy mà đau đớn lòng', '', 'cn'],
[0, 'Có tài mà cậy chi tài\nChữ tài liền với chữ tai một vần', '', 'cn'],
[0, 'Bắt phong trần phải phong trần\nCho thanh cao mới được phần thanh cao', '', 'bt'],
[0, 'Trời còn để có hôm nay\nTan sương đầu ngõ vén mây giữa trời', '', 'dl'],
[0, 'Đã mang lấy nghiệp vào thân\nCũng đừng trách lẫn trời gần trời xa', '', 'bt'],
[0, 'Anh hùng tiếng đã gọi rằng\nGiữa đường dẫu thấy bất bằng mà tha', '', 'nn']], 4);
themCau('hc', 'v', 'Hồ Chí Minh', n => n, [
['Nghe tiếng giã gạo, Nhật ký trong tù, bản dịch', 'Gạo đem vào giã bao đau đớn\nGạo giã xong rồi trắng tựa bông\nSống ở trên đời người cũng vậy\nGian nan rèn luyện mới thành công', '', 'kt'],
['Đi đường, Nhật ký trong tù, bản dịch Nam Trân', 'Đi đường mới biết gian lao\nNúi cao rồi lại núi cao trập trùng', '', 'kt'],
['Tự khuyên mình, Nhật ký trong tù, bản dịch Nam Trân', 'Ví không có cảnh đông tàn\nThì đâu có cảnh huy hoàng ngày xuân', '', 'dl'],
['Lời đề từ Nhật ký trong tù, bản dịch', 'Muốn nên sự nghiệp lớn\nTinh thần càng phải cao', '', 'dl'],
['Lời kêu gọi đồng bào cả nước, 17/7/1966', 'Không có gì quý hơn độc lập, tự do.', '', 'cn'],
['Phiên họp đầu tiên của Chính phủ, 3/9/1945', 'Một dân tộc dốt là một dân tộc yếu.', '', 'hh']], 4);
themCau('nk', 'v', 'Nguyễn Bỉnh Khiêm', n => n, [
['Nhàn', 'Ta dại, ta tìm nơi vắng vẻ\nNgười khôn, người đến chốn lao xao', '', 'bt'],
['Nhàn', 'Rượu, đến cội cây, ta sẽ uống\nNhìn xem phú quý tựa chiêm bao', '', 'bt'],
['Dại khôn', 'Làm người có dại mới nên khôn\nChớ dại ngây chi, chớ quá khôn', '', 'cn'],
['Thói đời', 'Còn bạc, còn tiền, còn đệ tử\nHết cơm, hết rượu, hết ông tôi', '', 'nn']]);
themCau('nt', 'v', 'Nguyễn Trãi', n => n, [
['Bình Ngô đại cáo, bản dịch Ngô Tất Tố', 'Đem đại nghĩa để thắng hung tàn\nLấy chí nhân để thay cường bạo', '', 'nn'],
['Bảo kính cảnh giới, bài 21', 'Ở bầu thì dáng ắt nên tròn\nXấu tốt đều thì rập khuôn', '', 'cn']], 2);
themCau('nc', 'v', 'Nam Cao', 'Đời thừa', [
[0, 'Kẻ mạnh không phải là kẻ giẫm lên vai kẻ khác để thỏa mãn lòng ích kỷ. Kẻ mạnh chính là kẻ giúp đỡ kẻ khác trên đôi vai mình.', '', 'nn']], 2);
[['Nguyễn Công Trứ', 'Cây thông', 'Kiếp sau xin chớ làm người\nLàm cây thông đứng giữa trời mà reo', 'cn'],
['Hồ Xuân Hương', 'Bánh trôi nước', 'Rắn nát mặc dầu tay kẻ nặn\nMà em vẫn giữ tấm lòng son', 'kt'],
['Phan Châu Trinh', 'Đập đá ở Côn Lôn', 'Tháng ngày bao quản thân sành sỏi\nMưa nắng càng bền dạ sắt son', 'kt'],
['Nguyễn Đình Chiểu', 'Than đạo', 'Chở bao nhiêu đạo thuyền không khẳm\nĐâm mấy thằng gian bút chẳng tà', 'cn'],
['Tố Hữu', 'Một khúc ca xuân, 1977', 'Lẽ nào vay mà không có trả\nSống là cho, đâu chỉ nhận riêng mình?', 'nn'],
['Chế Lan Viên', 'Tiếng hát con tàu, 1960', 'Khi ta ở, chỉ là nơi đất ở\nKhi ta đi, đất đã hóa tâm hồn', 'cn'],
['Xuân Quỳnh', 'Sóng, 1967', 'Cuộc đời tuy dài thế\nNăm tháng vẫn đi qua', 'tg'],
['Trịnh Công Sơn', 'Để gió cuốn đi', 'Sống trong đời sống cần có một tấm lòng', 'nn']].forEach((r, i) => CAU.push(['vn' + (i + 1), 'v', r[2], '', r[0], r[1], r[3]]));

/* Tục ngữ: mã nối tiếp tn_43 */
`kt|Kiến tha lâu cũng đầy tổ.
kt|Năng nhặt chặt bị.
kt|Góp gió thành bão.
kt|Tích tiểu thành đại.
kt|Mưa lâu thấm đất.
kt|Vạn sự khởi đầu nan.
kt|Mưu cao chẳng bằng chí dày.
kt|Muốn ăn cá cả phải thả câu dài.
kt|Còn nước còn tát.
kt|Chân cứng đá mềm.
dl|Có chí làm quan, có gan làm giàu.
dl|Tay làm hàm nhai, tay quai miệng trễ.
dl|Đầu xuôi đuôi lọt.
dl|Trong cái khó ló cái khôn.
dl|Trong cái rủi có cái may.
dl|Sau cơn mưa trời lại sáng.
dl|Hết cơn bĩ cực, đến hồi thái lai.
hh|Cần cù bù thông minh.
hh|Luyện mãi thành tài, miệt mài tất giỏi.
hh|Trăm hay không bằng tay quen.
hh|Nhất nghệ tinh, nhất thân vinh.
hh|Một nghề cho chín còn hơn chín nghề.
hh|Văn ôn võ luyện.
hh|Dốt đến đâu học lâu cũng biết.
hh|Biết thì thưa thốt, không biết thì dựa cột mà nghe.
hh|Nhất tự vi sư, bán tự vi sư.
hh|Ăn vóc học hay.
hh|Núi cao còn có núi cao hơn.
hh|Học đi đôi với hành.
tg|Thời gian là vàng bạc.
tg|Việc hôm nay chớ để ngày mai.
tg|Mất bò mới lo làm chuồng.
tg|Lá rụng về cội.
bt|No mất ngon, giận mất khôn.
bt|Chín bỏ làm mười.
bt|Tránh voi chẳng xấu mặt nào.
bt|Không ai giàu ba họ, không ai khó ba đời.
bt|Mưu sự tại nhân, thành sự tại thiên.
bt|Ăn được ngủ được là tiên.
bt|Khéo ăn thì no, khéo co thì ấm.
bt|Áo rách cốt cách người thương.
nn|Dĩ hòa vi quý.
nn|Lạt mềm buộc chặt.
nn|Đánh kẻ chạy đi, không ai đánh người chạy lại.
nn|Giàu vì bạn, sang vì vợ.
nn|Chọn bạn mà chơi, chọn nơi mà ở.
nn|Của cho không bằng cách cho.
nn|Một miếng khi đói bằng một gói khi no.
nn|Chia ngọt sẻ bùi.
nn|Kính trên nhường dưới.
nn|Con hơn cha là nhà có phúc.
nn|Anh em thuận hòa là nhà có phúc.
nn|Máu chảy ruột mềm.
nn|Môi hở răng lạnh.
nn|Có đi có lại mới toại lòng nhau.
nn|Áo năng may năng mới, người năng tới năng thân.
nn|Một lần bất tín, vạn lần bất tin.
nn|Bạn cũ bạn tốt, rượu cũ rượu ngon.
nn|Lời nói gói vàng.
cn|Uốn lưỡi bảy lần trước khi nói.
cn|Khôn ngoan chẳng lọ thật thà.
cn|Ăn ngay nói thật, mọi tật mọi lành.
cn|Thuốc đắng dã tật, sự thật mất lòng.
cn|Mất lòng trước, được lòng sau.
cn|Chữ tín quý hơn vàng.
cn|Cái nết đánh chết cái đẹp.
cn|Xấu người đẹp nết còn hơn đẹp người.
cn|Người ta là hoa đất.
cn|Một mặt người bằng mười mặt của.
cn|Trâu chết để da, người ta chết để tiếng.
cn|Tốt danh hơn lành áo.
cn|Vàng thật không sợ lửa.
cn|Gieo nhân nào, gặt quả nấy.
cn|Nhân vô thập toàn.
cn|Chim có tổ, người có tông.
cn|Làm khi lành, để dành khi đau.
cn|Cẩn tắc vô ưu.
cn|Sai một ly, đi một dặm.
cn|Nhàn cư vi bất thiện.
cn|Ăn cây nào, rào cây ấy.
cn|Ăn trông nồi, ngồi trông hướng.`.split('\n').forEach((d, i) => { const [k, t] = d.split('|'); CAU.push(['tn_' + (44 + i), 'v', t, '', 'Tục ngữ Việt Nam', '', k]); });

/* Ca dao: mã nối tiếp cd_14 */
`kt|Ai ơi giữ chí cho bền/Dù ai xoay hướng đổi nền mặc ai
kt|Rủ nhau đi cấy đi cày/Bây giờ khó nhọc có ngày phong lưu
kt|Dẫu rằng chí thiển tài hèn/Chịu khó nhẫn nại làm nên cơ đồ
kt|Non cao cũng có đường trèo/Đường dẫu hiểm nghèo cũng có lối đi
dl|Ai ơi đừng bỏ ruộng hoang/Bao nhiêu tấc đất tấc vàng bấy nhiêu
dl|Có khó mới có miếng ăn/Không dưng ai dễ đem phần đến cho
hh|Học là học để mà hành/Vừa hành vừa học mới thành người khôn
hh|Muốn sang thì bắc cầu kiều/Muốn con hay chữ thì yêu lấy thầy
hh|Đi cho biết đó biết đây/Ở nhà với mẹ biết ngày nào khôn
tg|Trăm năm bia đá thì mòn/Ngàn năm bia miệng vẫn còn trơ trơ
tg|Thức lâu mới biết đêm dài/Ở lâu mới biết con người có nhân
tg|Đời người có một gang tay/Ai hay ngủ ngày còn được nửa gang
nn|Nhiễu điều phủ lấy giá gương/Người trong một nước phải thương nhau cùng
nn|Nói lời phải giữ lấy lời/Đừng như con bướm đậu rồi lại bay
nn|Nói chín thì phải làm mười/Nói mười làm chín kẻ cười người chê
nn|Khôn ngoan đối đáp người ngoài/Gà cùng một mẹ chớ hoài đá nhau
nn|Kim vàng ai nỡ uốn câu/Người khôn ai nỡ nói nhau nặng lời
nn|Bạn bè là nghĩa tương tri/Sao cho sau trước một bề mới nên
nn|Ra đi vừa gặp bạn hiền/Cũng bằng ăn quả đào tiên trên trời
nn|Ngó lên nuộc lạt mái nhà/Bao nhiêu nuộc lạt nhớ ông bà bấy nhiêu
nn|Râu tôm nấu với ruột bầu/Chồng chan vợ húp gật đầu khen ngon
nn|Tu đâu cho bằng tu nhà/Thờ cha kính mẹ mới là chân tu
nn|Ai ơi bưng bát cơm đầy/Dẻo thơm một hạt đắng cay muôn phần
cn|Con người có tổ có tông/Như cây có cội như sông có nguồn
cn|Trong đầm gì đẹp bằng sen/Lá xanh bông trắng lại chen nhị vàng/Nhị vàng bông trắng lá xanh/Gần bùn mà chẳng hôi tanh mùi bùn
cn|Cười người chớ vội cười lâu/Cười người hôm trước hôm sau người cười
cn|Ai ơi chớ vội cười nhau/Ngẫm mình cho kỹ trước sau hãy cười
cn|Vàng thì thử lửa thử than/Chuông kêu thử tiếng, người ngoan thử lời
cn|Người trồng cây hạnh người chơi/Ta trồng cây đức để đời về sau
cn|Người đời hữu tử hữu sanh/Sống lo xứng phận, thác dành tiếng thơm
bt|Ở sao cho vừa lòng người/Ở rộng người cười, ở hẹp người chê`.split('\n').forEach((d, i) => { const [k, t] = d.split('|'); CAU.push(['cd_' + (15 + i), 'v', t.replace(/\//g, '\n'), '', 'Ca dao Việt Nam', '', k]); });
