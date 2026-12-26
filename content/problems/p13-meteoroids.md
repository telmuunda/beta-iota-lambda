---
topic: gravitation
difficulty: 2
answer: 9559
unit: km
tolerance: 0.01
sim: orbit
notes: kepler-problem
---

<!-- en -->
# How big a target is the Earth?

A swarm of meteoroids comes from very far away. All of them move in parallel at
$v_\infty = 10\ \text{km/s}$ relative to the Earth. A meteoroid whose original straight line passes the
Earth's centre at a distance $b$ (the **impact parameter**) may still hit the Earth even if $b > R_\oplus$,
because gravity bends its path.

What is the largest $b$ for which the meteoroid hits the Earth? Use
$GM_\oplus = 3.986\times10^{14}\ \text{m}^3/\text{s}^2$, $R_\oplus = 6371\ \text{km}$, and neglect the
atmosphere and the Sun.

<!-- hint -->
In the limiting case the orbit just grazes the surface. What is the angle between $\vec v$ and $\vec r$ at
that point? Use two conservation laws between "very far away" and "grazing".

<!-- solution -->
At the grazing point $\vec v$ is perpendicular to $\vec r$ and $r = R$. There is no need to know the shape of
the orbit: two conserved quantities are enough.

- Angular momentum (per unit mass): $v_\infty b = vR$.
- Energy (per unit mass): $\tfrac12v_\infty^2 = \tfrac12v^2 - \dfrac{GM}{R}$, so
  $v^2 = v_\infty^2 + v_e^2$, where $v_e = \sqrt{2GM/R} = 11.19\ \text{km/s}$ is the escape speed.

Therefore $v = \sqrt{10^2 + 11.19^2} = 15.0\ \text{km/s}$ and

$$
b = R\,\frac{v}{v_\infty} = R\sqrt{1 + \frac{v_e^2}{v_\infty^2}} = 6371 \times 1.500 \approx 9.56\times10^3\ \text{km}.
$$

The area of the target is $\pi b^2 = 2.25\,\pi R^2$: gravity makes the Earth more than twice as big a target.
This is called **gravitational focusing**. Limits: for $v_\infty \gg v_e$ we get $b \to R$, as for a plain
sphere; for very slow meteoroids $b \approx Rv_e/v_\infty$ grows without bound.

<!-- mn -->
# Дэлхий хэр том бай вэ?

Маш холоос солирын сүрэг ойртон ирж байна. Бүгд Дэлхийтэй харьцангуй $v_\infty = 10\ \text{км/с}$ хурдтай,
зэрэгцээ хөдөлнө. Анхны шулуун зам нь Дэлхийн төвөөс $b$ зайд өнгөрөх (энэ зайг **онилох зай** (impact
parameter) гэнэ) солир $b > R_\oplus$ байсан ч Дэлхийг мөргөж болно, учир нь таталцал замыг нь муруйлгадаг.

Солир Дэлхийг мөргөх хамгийн их $b$ хэд вэ? $GM_\oplus = 3.986\times10^{14}\ \text{м}^3/\text{с}^2$,
$R_\oplus = 6371\ \text{км}$ гэж ав. Агаар мандал ба Нарны нөлөөг үл тооно.

<!-- hint -->
Захын тохиолдолд зам нь Дэлхийн гадаргууг зөвхөн шүргэнэ. Тэр цэгт $\vec v$ ба $\vec r$-ийн хоорондох өнцөг
хэд вэ? «Маш хол» ба «шүргэх» хоёр төлөвийн хооронд хадгалалтын хоёр хуулийг хэрэглэ.

<!-- solution -->
Шүргэх цэгт $\vec v$ нь $\vec r$-д перпендикуляр, $r = R$. Замын хэлбэрийг мэдэх шаардлагагүй: хадгалагдах
хоёр хэмжигдэхүүн хангалттай.

- Импульсийн момент (нэгж масст): $v_\infty b = vR$.
- Энерги (нэгж масст): $\tfrac12v_\infty^2 = \tfrac12v^2 - \dfrac{GM}{R}$, эндээс
  $v^2 = v_\infty^2 + v_e^2$; энд $v_e = \sqrt{2GM/R} = 11.19\ \text{км/с}$ нь зугтах хурд (escape speed).

Иймд $v = \sqrt{10^2 + 11.19^2} = 15.0\ \text{км/с}$ ба

$$
b = R\,\frac{v}{v_\infty} = R\sqrt{1 + \frac{v_e^2}{v_\infty^2}} = 6371 \times 1.500 \approx 9.56\times10^3\ \text{км}.
$$

Байны талбай $\pi b^2 = 2.25\,\pi R^2$: таталцлын ачаар Дэлхий хоёр дахин илүү том бай болж байна. Үүнийг
**таталцлын фокуслалт** (gravitational focusing) гэнэ. Хязгаарын тохиолдлууд: $v_\infty \gg v_e$ үед энгийн
бөмбөрцөг шиг $b \to R$; маш удаан солирын хувьд $b \approx Rv_e/v_\infty$ хязгааргүй өснө.
