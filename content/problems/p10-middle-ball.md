---
topic: mechanics
difficulty: 2
answer: 1.0
unit: m/s
tolerance: 0.01
notes: momentum-and-collisions
source: classic
---

<!-- en -->
# The ball in the middle

A light ball of mass $m_1 = 0.10\ \text{kg}$ moves at $v = 9.0\ \text{m/s}$ towards a heavy ball of mass
$m_3 = 2.5\ \text{kg}$ at rest. You may place one more ball, of **any mass** you like, at rest between
them. All collisions are head-on and perfectly elastic.

What is the greatest speed you can give to the heavy ball?

<!-- hint -->
In an elastic collision with a ball at rest, the target leaves with $\dfrac{2m_1}{m_1+m_2}v$. Apply this
twice, then ask which $m_2$ makes the denominator smallest.

<!-- solution -->
After the first collision the middle ball has $v_2 = \dfrac{2m_1}{m_1+m_2}v$, and after the second the
heavy ball has

$$
v_3 = \frac{2m_2}{m_2+m_3}\,v_2 = \frac{4m_1m_2\,v}{(m_1+m_2)(m_2+m_3)}
    = \frac{4m_1 v}{m_1 + m_3 + \left(m_2 + \dfrac{m_1m_3}{m_2}\right)} .
$$

Only the bracket depends on $m_2$. By AM–GM it is smallest when both terms are equal:

$$
m_2 = \sqrt{m_1m_3} = \sqrt{0.10\times2.5} = 0.50\ \text{kg}.
$$

$$
v_3 = \frac{4m_1 v}{\left(\sqrt{m_1}+\sqrt{m_3}\right)^2} = \frac{4\times0.10\times0.50\times9.0}{0.60\times3.0} = 1.0\ \text{m/s}.
$$

Without the middle ball the heavy one would get only $2m_1v/(m_1+m_3) = 0.69\ \text{m/s}$.

Is there a third collision that spoils this? After the hits, ball 1 moves back at
$\frac{0.10-0.50}{0.60}\times9.0 = -6.0\ \text{m/s}$ and ball 2 at $\frac{0.50-2.5}{3.0}\times3.0 = -2.0\ \text{m/s}$.
Ball 2 never catches ball 1, so no.

> The geometric mean is a *matching* rule. The same idea appears in the anti-reflection coating, where
> the best refractive index is $\sqrt{n}$.

<!-- mn -->
# Дундах бөмбөг

$m_1 = 0.10\ \text{кг}$ масстай хөнгөн бөмбөг тайван байгаа $m_3 = 2.5\ \text{кг}$ масстай хүнд бөмбөг рүү
$v = 9.0\ \text{м/с}$ хурдтай ойртож байна. Та хоёрынх нь дунд **дурын масстай** өөр нэг бөмбөгийг тайван
байдалд тавьж болно. Бүх мөргөлт төвийн бөгөөд төгс харимхай.

Хүнд бөмбөгт олгож болох хамгийн их хурд хэд вэ?

<!-- hint -->
Тайван бөмбөгийг харимхай мөргөхөд тэр нь $\dfrac{2m_1}{m_1+m_2}v$ хурдтай болно. Үүнийг хоёр удаа
хэрэглээд, ямар $m_2$ хуваарийг хамгийн бага болгохыг ол.

<!-- solution -->
Эхний мөргөлтийн дараа дундах бөмбөг $v_2 = \dfrac{2m_1}{m_1+m_2}v$ хурдтай, хоёр дахийн дараа хүнд
бөмбөг

$$
v_3 = \frac{2m_2}{m_2+m_3}\,v_2 = \frac{4m_1m_2\,v}{(m_1+m_2)(m_2+m_3)}
    = \frac{4m_1 v}{m_1 + m_3 + \left(m_2 + \dfrac{m_1m_3}{m_2}\right)}
$$

хурдтай болно. Зөвхөн хаалтан доторх илэрхийлэл $m_2$-оос хамаарна. Арифметик-геометрийн дунджийн
тэнцэтгэл бишээр хоёр гишүүн тэнцүү үед энэ нь хамгийн бага:

$$
m_2 = \sqrt{m_1m_3} = \sqrt{0.10\times2.5} = 0.50\ \text{кг}.
$$

$$
v_3 = \frac{4m_1 v}{\left(\sqrt{m_1}+\sqrt{m_3}\right)^2} = \frac{4\times0.10\times0.50\times9.0}{0.60\times3.0} = 1.0\ \text{м/с}.
$$

Дундах бөмбөггүй бол хүнд бөмбөг ердөө $2m_1v/(m_1+m_3) = 0.69\ \text{м/с}$ хурд авах байв.

Дахиад нэг мөргөлт болж үүнийг өөрчлөх үү? Мөргөлтүүдийн дараа 1-р бөмбөг
$\frac{0.10-0.50}{0.60}\times9.0 = -6.0\ \text{м/с}$, 2-р бөмбөг $\frac{0.50-2.5}{3.0}\times3.0 = -2.0\ \text{м/с}$
хурдтай буцна. 2-р бөмбөг 1-рийг хэзээ ч гүйцэхгүй тул үгүй.

> Геометрийн дундаж бол *тохируулгын* дүрэм юм. Үүнтэй ижил санаа ойлтгүй бүрхүүлд гардаг: тэнд хамгийн
> сайн хугарлын илтгэгч нь $\sqrt{n}$.
