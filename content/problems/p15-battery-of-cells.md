---
topic: electromagnetism
difficulty: 2
answer: 3.0
unit: A
tolerance: 0.01
notes: dc-and-rc-circuits
source: classic
---

<!-- en -->
# Twenty-four cells

You have 24 identical cells, each with emf $\mathcal E = 1.5\ \text{V}$ and internal resistance
$r = 0.50\ \Omega$. You must use all of them, arranged as $p$ equal branches in parallel, each branch made of
$s$ cells in series. The battery feeds a resistor $R = 3.0\ \Omega$.

What is the largest current you can send through $R$?

<!-- hint -->
One branch has emf $s\mathcal E$ and resistance $sr$. What are the emf and the internal resistance of $p$
such branches in parallel? Then use $sp = 24$.

<!-- solution -->
Equal branches in parallel keep the emf $s\mathcal E$ and divide the resistance: $sr/p$. So

$$
I = \frac{s\mathcal E}{R + sr/p} = \frac{\mathcal E}{\dfrac Rs + \dfrac rp} .
$$

The product of the two terms in the denominator is $Rr/(sp) = Rr/24$: it is **fixed**. Two positive numbers
with a fixed product have the smallest sum when they are equal, that is when

$$
\frac Rs = \frac rp \quad\Leftrightarrow\quad R = \frac{sr}{p} .
$$

The best battery has an internal resistance equal to the load. Here $s/p = R/r = 6$ and $sp = 24$, which gives
$s = 12$, $p = 2$, and

$$
I = \frac{12\times1.5}{3.0 + 3.0} = 3.0\ \text{A}.
$$

Compare: all 24 in series give $36/(3+12) = 2.4\ \text{A}$, and all in parallel only
$1.5/(3+0.02) = 0.50\ \text{A}$. If the best $s$ were not a whole number that divides 24, we would have to try
its two neighbours.

<!-- mn -->
# Хорин дөрвөн элемент

Танд $\mathcal E = 1.5\ \text{В}$ ЦХХ-тэй, $r = 0.50\ \Omega$ дотоод эсэргүүцэлтэй 24 ижил элемент байна.
Бүгдийг нь хэрэглэх ёстой: $s$ элементийг цуваа холбож нэг салаа, ийм ижил $p$ салааг зэрэгцээ холбоно.
Батарей $R = 3.0\ \Omega$ эсэргүүцлийг тэжээнэ.

$R$-ээр гүйлгэж болох хамгийн их гүйдэл хэд вэ?

<!-- hint -->
Нэг салааны ЦХХ $s\mathcal E$, эсэргүүцэл $sr$. Ийм $p$ салааг зэрэгцээ холбоход ЦХХ ба дотоод эсэргүүцэл хэд
болох вэ? Дараа нь $sp = 24$-ийг ашигла.

<!-- solution -->
Ижил салаануудыг зэрэгцээ холбоход ЦХХ $s\mathcal E$ хэвээр, эсэргүүцэл $sr/p$ болж багасна. Иймд

$$
I = \frac{s\mathcal E}{R + sr/p} = \frac{\mathcal E}{\dfrac Rs + \dfrac rp} .
$$

Хуваарийн хоёр гишүүний үржвэр $Rr/(sp) = Rr/24$ нь **тогтмол**. Үржвэр нь тогтмол хоёр эерэг тооны нийлбэр
тэд тэнцүү үед хамгийн бага байдаг, өөрөөр хэлбэл

$$
\frac Rs = \frac rp \quad\Leftrightarrow\quad R = \frac{sr}{p} .
$$

Хамгийн сайн батарейн дотоод эсэргүүцэл ачааллын эсэргүүцэлтэй тэнцүү. Энд $s/p = R/r = 6$, $sp = 24$ тул
$s = 12$, $p = 2$ ба

$$
I = \frac{12\times1.5}{3.0 + 3.0} = 3.0\ \text{А}.
$$

Харьцуулбал: 24-ийг бүгдийг цуваа холбовол $36/(3+12) = 2.4\ \text{А}$, бүгдийг зэрэгцээ холбовол ердөө
$1.5/(3+0.02) = 0.50\ \text{А}$. Хэрэв хамгийн сайн $s$ нь 24-ийг хуваадаг бүхэл тоо биш байсан бол хоёр
талынх нь утгыг шалгах хэрэгтэй болно.
