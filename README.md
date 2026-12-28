# Mosque of Ibn Azhar and Naseem

Sheikh Imam and the 13 Abdallahs: five daily prayers, Jumu'ah, Tahajjud, Ishraq, Witr and Taraweeh, at Dubai times.

- `prayer.py` runs the prayers from GitHub Actions and writes `prayer-log/`
- `web-src/crowd.js` brings the other worshippers of the website in for each prayer and out again
- `family_dua.py` holds the names of the family, the 99 names of Allah and the duas the Imam makes aloud after every fard, with everyone answering Ameen
- `web/` is the 3D view (source in `web-src/app.js`, data written by `web_data.py`)
- `prayer_times.py` calculates the Dubai times for any date. Official times can be added to `published.csv`, and Ramadan dates corrected in `ramadan.csv`

[Deploy the 3D view to Render](https://render.com/deploy)

The men are made from the MakeHuman base mesh (CC0). Quran recitation streams from everyayah.com, adhans from aladhan.com. Duas are recorded with the Piper ar_JO-kareem voice.
