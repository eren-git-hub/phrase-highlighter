# phrase-highlighter

Ein Mod für Claude Code: Tippst du Vibecoding-Phrasen wie „mach das“, „weiter“ oder „make no mistakes“, leuchten sie in der Chatbox auf, und auf der Oberkante der Box spielen kleine Pixelfiguren die passende Szene.

| Phrase (Beispiel) | Szene |
| --- | --- |
| lock in | ein Vorhängeschloss schnappt zu |
| mache keine fehler | ein Radiergummi macht aus Kreuzen Häkchen |
| claude | ein Roboter tippt am Laptop |
| mach das | ein Roboter mit Bauhelm mauert eine Wand |
| ship it, push | eine Rakete fliegt vorbei |
| let him cook | ein Spiegelei fliegt aus der Pfanne |
| weiter | ein bunter Zug fährt über die Box |
| nochmal | ein Wiederholen-Pfeil rollt hin und her |
| fix das | der Roboter fängt einen Käfer mit dem Kescher |
| ultrathink | ein Gehirn grübelt, bis die Glühbirne angeht |
| lass dir zeit | eine Schildkröte spaziert vorbei |
| vibe | ein Equalizer mit Noten |
| cool | eine Sonnenbrille fällt auf ein Smiley |
| krass | Flammen |
| make it pop | ein Pinsel malt einen Regenbogen |
| geschafft | Konfetti |
| bitte | große Bettelaugen |
| danke | Herzen |
| scheiße, schlecht | der Roboter weint im Regen |

Die ganze Liste steht in [hooks/phrases.ts](hooks/phrases.ts).

## Installieren

In der Claude-Desktop-App: im Code-Tab neben der Chatbox auf **+** klicken, dann **Plugins**, **Add marketplace** mit `eren-git-hub/phrase-highlighter`, danach **Add plugin**.

In Claude Code im Terminal:

```
/plugin install phrase-highlighter --marketplace eren-git-hub/phrase-highlighter
```

Aus einer Shell:

```
claude plugin install phrase-highlighter --marketplace eren-git-hub/phrase-highlighter
```

Danach eine neue Session öffnen. Die Figuren laufen nur im Code-Tab der Desktop-App.

## Eigene Phrasen

- `/highlight <Phrase>`: eigene Phrase hinzufügen
- `/highlight <Effekt>: <Phrase>`: mit einem bestimmten Effekt, zum Beispiel `/highlight rakete: deploy`
- `/highlight weg <Phrase>`: Phrase entfernen
- `/highlight`: alle Phrasen und Effekte zeigen

---

Inoffizielles Fanprojekt, nicht von Anthropic.
