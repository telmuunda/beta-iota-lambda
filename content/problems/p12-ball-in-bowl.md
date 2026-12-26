---
topic: oscillations
difficulty: 2
answer: 1.405
unit: s
tolerance: 0.01
notes: large-amplitude-pendulum, rigid-body-rotation
source: classic
---

<!-- en -->
# A ball in a bowl

A solid uniform ball of radius $r = 5.0\ \text{cm}$ rolls **without slipping** back and forth near the
bottom of a spherical bowl of radius $R = 40\ \text{cm}$. The swings are small and
$g = 9.8\ \text{m/s}^2$.

What is the period of the oscillation?

<!-- hint -->
The centre of the ball moves on a circle of radius $R - r$, not $R$. Write the total energy with one
coordinate, the angle $\varphi$ of the centre from the vertical, and read off $\omega^2$.

<!-- solution -->
Let $\varphi$ be the angle between the vertical and the line from the centre of the bowl to the centre of
the ball. The centre of the ball moves with $v = (R-r)\dot\varphi$.

Rolling without slipping means that the ball spins at $\Omega = v/r$. With $I = \tfrac25mr^2$ the kinetic
energy is

$$
K = \tfrac12mv^2 + \tfrac12\cdot\tfrac25mr^2\cdot\frac{v^2}{r^2} = \tfrac12\cdot\tfrac75\,m(R-r)^2\dot\varphi^2 .
$$

For small angles the potential energy is $U = mg(R-r)(1-\cos\varphi) \approx \tfrac12mg(R-r)\varphi^2$.
Dividing the two coefficients,

$$
\omega^2 = \frac{mg(R-r)}{\tfrac75m(R-r)^2} = \frac{5g}{7(R-r)},
\qquad
T = 2\pi\sqrt{\frac{7(R-r)}{5g}} = 2\pi\sqrt{\frac{7\times0.35}{5\times9.8}} \approx 1.40\ \text{s}.
$$

A block sliding without friction would need only $2\pi\sqrt{(R-r)/g} = 1.19\ \text{s}$. The rolling ball is
slower because part of its energy goes into spin: it acts as if it had $7/5$ of its mass but only its real
weight.

> Friction is needed to roll, yet it does no work: the point of contact is at rest. That is why energy
> conservation may be used.

<!-- mn -->
# Аяган доторх бөмбөлөг

$r = 5.0\ \text{см}$ радиустай нэгэн төрлийн цул бөмбөлөг $R = 40\ \text{см}$ радиустай бөмбөлөг хэлбэрийн
аяганы ёроол орчимд **гулсахгүйгээр** нааш цааш өнхөрнө. Хэлбэлзэл бага, $g = 9.8\ \text{м/с}^2$.

Хэлбэлзлийн үе хэд вэ?

<!-- hint -->
Бөмбөлгийн төв $R$ биш, $R - r$ радиустай тойргоор хөдөлнө. Бүтэн энергийг ганц координатаар — төвийн босоо
шулуунаас хазайсан $\varphi$ өнцгөөр — бичээд $\omega^2$-ийг ол.

<!-- solution -->
Аяганы төвөөс бөмбөлгийн төв рүү татсан шулуун босоо чиглэлтэй үүсгэх өнцгийг $\varphi$ гэе. Бөмбөлгийн төв
$v = (R-r)\dot\varphi$ хурдтай хөдөлнө.

Гулсахгүй өнхрөх тул бөмбөлөг $\Omega = v/r$ өнцөг хурдтай эргэнэ. $I = \tfrac25mr^2$ үед кинетик энерги

$$
K = \tfrac12mv^2 + \tfrac12\cdot\tfrac25mr^2\cdot\frac{v^2}{r^2} = \tfrac12\cdot\tfrac75\,m(R-r)^2\dot\varphi^2 .
$$

Бага өнцөгт потенциал энерги $U = mg(R-r)(1-\cos\varphi) \approx \tfrac12mg(R-r)\varphi^2$. Хоёр
коэффициентийг харьцуулбал

$$
\omega^2 = \frac{mg(R-r)}{\tfrac75m(R-r)^2} = \frac{5g}{7(R-r)},
\qquad
T = 2\pi\sqrt{\frac{7(R-r)}{5g}} = 2\pi\sqrt{\frac{7\times0.35}{5\times9.8}} \approx 1.40\ \text{с}.
$$

Үрэлтгүй гулсах биед ердөө $2\pi\sqrt{(R-r)/g} = 1.19\ \text{с}$ хэрэгтэй. Өнхрөх бөмбөлгийн энергийн нэг
хэсэг эргэлтэд зарцуулагддаг тул тэр удаан: яг л масс нь $7/5$ дахин их, харин жин нь хэвээрээ мэт
хөдөлнө.

> Өнхрөхөд үрэлт хэрэгтэй ч тэр ажил хийхгүй: шүргэлцэх цэг тайван байдаг. Тиймээс энерги хадгалагдах
> хуулийг хэрэглэж болно.
