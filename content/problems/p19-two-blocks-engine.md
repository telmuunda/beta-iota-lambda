---
topic: thermo
difficulty: 2
answer: 420
unit: kJ
tolerance: 0.01
notes: first-law-and-heat-engines
source: classic
---

<!-- en -->
# An engine between two blocks

Two identical metal blocks, each with constant heat capacity $C = 4.2\ \text{kJ/K}$, have temperatures
$T_1 = 400\ \text{K}$ and $T_2 = 100\ \text{K}$. An engine uses the hot block as its heater and the cold one as its
cooler, and works until the blocks reach the same temperature. No heat goes anywhere else.

What is the **greatest** work the engine can do?

<!-- hint -->
The temperatures of the blocks change, so there is no single Carnot efficiency. Which quantity stays constant in the
best possible process? Use it to find the final temperature first.

<!-- solution -->
The best engine is reversible, so the total entropy of the two blocks does not change. For a block
$dS = C\,dT/T$. With the common final temperature $T_f$,

$$
C\ln\frac{T_f}{T_1} + C\ln\frac{T_f}{T_2} = 0
\quad\Rightarrow\quad
T_f = \sqrt{T_1T_2} = 200\ \text{K}.
$$

The work is the energy that the blocks have lost:

$$
W = C(T_1 - T_f) - C(T_f - T_2) = C\left(T_1 + T_2 - 2\sqrt{T_1T_2}\right) = C\left(\sqrt{T_1}-\sqrt{T_2}\right)^2 .
$$

$$
W = 4.2\times(20 - 10)^2 = 420\ \text{kJ}.
$$

If the blocks simply touched, no work would be done and they would end at $(T_1+T_2)/2 = 250\ \text{K}$. The engine
leaves them cooler, at $200\ \text{K}$; the missing $2C\times50\ \text{K} = 420\ \text{kJ}$ is exactly the work.

A common mistake is to use $\eta = 1 - T_2/T_1 = 75\%$ for the whole process. That is the efficiency only of the first
moment; it falls to zero as the temperatures come together.

<!-- mn -->
# Хоёр биеийн хоорондох хөдөлгүүр

Тус бүр $C = 4.2\ \text{кЖ/K}$ тогтмол дулаан багтаамжтай хоёр ижил металл бие $T_1 = 400\ \text{K}$,
$T_2 = 100\ \text{K}$ температуртай. Дулааны хөдөлгүүр халуун биеийг халаагуур, хүйтнийг нь хөргүүр болгон,
биеүүдийн температур тэнцэх хүртэл ажиллана. Дулаан өөр хаашаа ч алдагдахгүй.

Хөдөлгүүрийн хийж чадах **хамгийн их** ажил хэд вэ?

<!-- hint -->
Биеүүдийн температур өөрчлөгдөх тул Карногийн нэг тодорхой АҮК гэж байхгүй. Хамгийн сайн процесст аль хэмжигдэхүүн
тогтмол үлдэх вэ? Түүгээр эхлээд эцсийн температурыг ол.

<!-- solution -->
Хамгийн сайн хөдөлгүүр эргэх (reversible) процессоор ажиллах тул хоёр биеийн нийт энтропи өөрчлөгдөхгүй. Нэг биеийн хувьд
$dS = C\,dT/T$. Эцсийн ижил температурыг $T_f$ гэвэл

$$
C\ln\frac{T_f}{T_1} + C\ln\frac{T_f}{T_2} = 0
\quad\Rightarrow\quad
T_f = \sqrt{T_1T_2} = 200\ \text{K}.
$$

Ажил нь биеүүдийн алдсан энергитэй тэнцүү:

$$
W = C(T_1 - T_f) - C(T_f - T_2) = C\left(T_1 + T_2 - 2\sqrt{T_1T_2}\right) = C\left(\sqrt{T_1}-\sqrt{T_2}\right)^2 .
$$

$$
W = 4.2\times(20 - 10)^2 = 420\ \text{кЖ}.
$$

Биеүүдийг зүгээр л шүргэлцүүлбэл ажил хийгдэхгүй, эцэст нь $(T_1+T_2)/2 = 250\ \text{K}$ болно. Хөдөлгүүр тэднийг
илүү хүйтэн, $200\ \text{K}$ болгож үлдээнэ; дутсан $2C\times50\ \text{K} = 420\ \text{кЖ}$ нь яг хийсэн ажил юм.

Түгээмэл алдаа бол бүх процесст $\eta = 1 - T_2/T_1 = 75\%$-ийг хэрэглэх явдал. Энэ нь зөвхөн эхний агшны АҮК;
температурууд ойртох тусам тэг болтлоо буурна.
