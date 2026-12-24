---
topic: thermo
difficulty: 2
answer: 8.47
unit: s
tolerance: 0.015
notes: heat-transfer
source: classic
---

<!-- en -->
# The kettle that never boils

An old kettle holds $1.0\ \text{kg}$ of water. Its heater gives $500\ \text{W}$, but in a room at
$20\ °\text{C}$ the water stops warming at $85\ °\text{C}$ and never boils. Neglect the heat capacity of the kettle
itself, evaporation, and any change in the room; for water $c = 4.2\ \text{kJ/(kg K)}$.

The heater is switched off. How long does it take the water to cool from $85\ °\text{C}$ to $84\ °\text{C}$?

<!-- hint -->
Why does the water stop warming at $85\ °\text{C}$? That tells you how much heat the kettle loses per second at that
temperature.

<!-- solution -->
At $85\ °\text{C}$ the temperature is steady, so the kettle loses heat exactly as fast as the heater supplies it:
$500\ \text{W}$. Just after switching off, the loss is still $500\ \text{W}$, now paid for by the water.

To cool by one degree the water must give up $mc\,\Delta T = 1.0\times4200\times1 = 4200\ \text{J}$, so

$$
t \approx \frac{4200}{500} = 8.4\ \text{s}.
$$

**More precisely.** The loss follows Newton's law, $P = P_0\,\dfrac{T - T_r}{T_0 - T_r}$ with $T_0 - T_r = 65\ \text{K}$, so
it falls a little as the water cools. Then

$$
t = \frac{mc\,(T_0 - T_r)}{P_0}\,\ln\frac{65}{64} = 546\ \text{s}\times0.0155 = 8.47\ \text{s}.
$$

The correction is under $1\%$, because $1\ \text{K}$ is small compared with $65\ \text{K}$. Either answer is accepted.

> We never needed to know how the heat is lost, or the shape and area of the kettle. The steady state measured it for us.

<!-- mn -->
# Хэзээ ч буцалдаггүй данх

Хуучин данханд $1.0\ \text{кг}$ ус байна. Халаагуур нь $500\ \text{Вт}$ чадалтай ч $20\ °\text{C}$ температуртай өрөөнд ус
$85\ °\text{C}$ хүрээд цааш халахаа больж, хэзээ ч буцалдаггүй. Данхны өөрийн дулаан багтаамж, ууршилт, өрөөний
температурын өөрчлөлтийг үл тооно; усны хувьд $c = 4.2\ \text{кЖ/(кг K)}$.

Халаагуурыг унтраав. Ус $85\ °\text{C}$-аас $84\ °\text{C}$ хүртэл хөрөхөд хэр хугацаа орох вэ?

<!-- hint -->
Ус яагаад $85\ °\text{C}$-д халахаа больсон бэ? Энэ нь тухайн температурт данх секундэд хэр их дулаан алддагийг хэлж
өгнө.

<!-- solution -->
$85\ °\text{C}$-д температур тогтмол тул данх халаагуурын өгч буй дулааныг яг тэр хурдаар нь алдана: $500\ \text{Вт}$.
Унтраасны дараахан алдагдал $500\ \text{Вт}$ хэвээр, гэхдээ одоо үүнийг ус өөрөө нөхнө.

Нэг градус хөрөхийн тулд ус $mc\,\Delta T = 1.0\times4200\times1 = 4200\ \text{Ж}$ дулаан өгөх ёстой тул

$$
t \approx \frac{4200}{500} = 8.4\ \text{с}.
$$

**Илүү нарийвчлалтай.** Алдагдал Ньютоны хуулийг дагана: $P = P_0\,\dfrac{T - T_r}{T_0 - T_r}$, энд
$T_0 - T_r = 65\ \text{K}$. Ус хөрөх тусам энэ нь бага зэрэг буурна. Тэгвэл

$$
t = \frac{mc\,(T_0 - T_r)}{P_0}\,\ln\frac{65}{64} = 546\ \text{с}\times0.0155 = 8.47\ \text{с}.
$$

$1\ \text{K}$ нь $65\ \text{K}$-ээс хамаагүй бага тул засвар $1\%$ хүрэхгүй. Хоёр хариуны алийг ч зөвд тооцно.

> Дулаан яг яаж алдагддаг, данх ямар хэлбэр, талбайтай болохыг мэдэх огт шаардлагагүй байлаа. Тогтворжсон горим үүнийг
> бидний өмнөөс хэмжээд өгчихсөн.
