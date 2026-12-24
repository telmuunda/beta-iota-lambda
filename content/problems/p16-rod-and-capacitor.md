---
topic: electromagnetism
difficulty: 3
answer: 4.9
unit: m/s²
tolerance: 0.01
notes: electromagnetic-induction
source: classic
---

<!-- en -->
# A falling rod charges a capacitor

Two long vertical rails, $\ell = 0.50\ \text{m}$ apart, are joined at the top by an uncharged capacitor
$C = 40\ \text{mF}$. A horizontal rod of mass $m = 10\ \text{g}$ can slide along the rails without friction
and always stays in contact with them. A uniform magnetic field $B = 1.0\ \text{T}$ is horizontal and
perpendicular to the plane of the rails. All resistance is negligible and $g = 9.8\ \text{m/s}^2$.

The rod is released from rest. What is its acceleration?

<!-- hint -->
There is no resistance, so the voltage on the capacitor equals the emf $B\ell v$ at every moment. What current
does that need? The answer to "does the rod reach a terminal speed?" may surprise you.

<!-- solution -->
At speed $v$ the emf in the rod is $B\ell v$. With no resistance, this is the voltage on the capacitor:
$q = CB\ell v$. The current is the rate at which this charge grows:

$$
I = \frac{dq}{dt} = CB\ell\,\frac{dv}{dt} = CB\ell a .
$$

The magnetic force on the rod, $BI\ell = CB^2\ell^2a$, opposes the motion (Lenz). Newton's second law:

$$
ma = mg - CB^2\ell^2a
\quad\Rightarrow\quad
a = \frac{mg}{m + CB^2\ell^2} .
$$

Here $CB^2\ell^2 = 0.040\times1.0\times0.25 = 0.010\ \text{kg}$, exactly the mass of the rod, so

$$
a = \frac g2 = 4.9\ \text{m/s}^2 .
$$

The acceleration is **constant**. With a resistor in place of the capacitor the force grows with $v$ and the rod
reaches a terminal speed. Here the force depends on $a$, not on $v$, so the capacitor acts as extra mass
$CB^2\ell^2$.

**Energy check.** After falling a height $h$: $\tfrac12mv^2 + \tfrac12C(B\ell v)^2 = \tfrac12(m + CB^2\ell^2)v^2 = mgh$,
so $v^2 = 2ah$ with the same $a$. In practice the voltage $B\ell v$ cannot grow for ever: at some point the
capacitor breaks down, and the model ends there.

<!-- mn -->
# Унаж буй саваа конденсатор цэнэглэнэ

Хоорондоо $\ell = 0.50\ \text{м}$ зайтай хоёр урт босоо төмөр замын дээд үзүүрийг цэнэггүй
$C = 40\ \text{мФ}$ конденсатороор холбожээ. $m = 10\ \text{г}$ масстай хэвтээ саваа замын дагуу үрэлтгүй гулсах
бөгөөд замтай үргэлж шүргэлцэнэ. $B = 1.0\ \text{Тл}$ нэгэн төрлийн соронзон орон хэвтээ, замын хавтгайд
перпендикуляр. Бүх эсэргүүцлийг үл тооно, $g = 9.8\ \text{м/с}^2$.

Савааг тайван байдлаас тавив. Түүний хурдатгал хэд вэ?

<!-- hint -->
Эсэргүүцэл байхгүй тул конденсаторын хүчдэл агшин бүрд $B\ell v$ ЦХХ-тэй тэнцүү. Үүнд ямар гүйдэл хэрэгтэй вэ?
«Саваа хязгаарын хурдад хүрэх үү?» гэдэг асуултын хариу таныг гайхшруулж магадгүй.

<!-- solution -->
$v$ хурдтай үед саваанд $B\ell v$ ЦХХ үүснэ. Эсэргүүцэлгүй тул энэ нь конденсаторын хүчдэл болно:
$q = CB\ell v$. Гүйдэл бол энэ цэнэгийн өсөх хурд:

$$
I = \frac{dq}{dt} = CB\ell\,\frac{dv}{dt} = CB\ell a .
$$

Саваанд үйлчлэх соронзон хүч $BI\ell = CB^2\ell^2a$ хөдөлгөөнийг эсэргүүцнэ (Ленцийн дүрэм). Ньютоны хоёрдугаар
хуулиар:

$$
ma = mg - CB^2\ell^2a
\quad\Rightarrow\quad
a = \frac{mg}{m + CB^2\ell^2} .
$$

Энд $CB^2\ell^2 = 0.040\times1.0\times0.25 = 0.010\ \text{кг}$ нь савааны масстай яг тэнцүү тул

$$
a = \frac g2 = 4.9\ \text{м/с}^2 .
$$

Хурдатгал **тогтмол**. Конденсаторын оронд резистор байсан бол хүч $v$-тэй хамт өсөж, саваа хязгаарын хурдад хүрэх
байв. Харин энд хүч $v$-ээс биш, $a$-аас хамаарах тул конденсатор нь $CB^2\ell^2$ нэмэлт масс мэт үйлчилнэ.

**Энергиэр шалгах.** $h$ өндөр унасны дараа
$\tfrac12mv^2 + \tfrac12C(B\ell v)^2 = \tfrac12(m + CB^2\ell^2)v^2 = mgh$, эндээс ижил $a$-тай $v^2 = 2ah$ гарна.
Бодит байдалд $B\ell v$ хүчдэл хязгааргүй өсөж чадахгүй: конденсатор ямар нэг хүчдэлд нэвт цохигдох ба загвар маань
түүгээр дуусна.
