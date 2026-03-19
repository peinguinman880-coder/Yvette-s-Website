from pathlib import Path

from mido import Message, MidiFile, MidiTrack, bpm2tempo, MetaMessage


def make_single_note_midi(note_name: str, midi_note: int, out_path: Path, seconds: float = 1.5) -> None:
  """
  Create a simple one-note MIDI file for a flute sound.

  - Program 73 = flute in General MIDI.
  - Single note_on / note_off on channel 0.
  """
  mid = MidiFile(type=1)
  track = MidiTrack()
  mid.tracks.append(track)

  # Global tempo (roughly 120 bpm)
  bpm = 120
  tempo = bpm2tempo(bpm)
  track.append(MetaMessage("set_tempo", tempo=tempo, time=0))

  # Use General MIDI flute program on channel 0
  track.append(Message("program_change", program=73, channel=0, time=0))

  # Compute ticks for the requested duration
  # Default ticks_per_beat is 480 in mido; duration in beats = seconds * bpm / 60
  beats = seconds * bpm / 60.0
  ticks = int(mid.ticks_per_beat * beats)

  # Note on, then note off after "ticks"
  velocity = 80
  track.append(Message("note_on", note=midi_note, velocity=velocity, channel=0, time=0))
  track.append(Message("note_off", note=midi_note, velocity=0, channel=0, time=ticks))

  # End of track
  track.append(MetaMessage("end_of_track", time=0))

  out_path.parent.mkdir(parents=True, exist_ok=True)
  mid.save(out_path)


def main() -> None:
  root = Path(__file__).resolve().parent
  audio_dir = root / "public" / "audio"

  # Middle octave notes (C4–B4) in General MIDI
  notes = {
    "C": 60,
    "D": 62,
    "E": 64,
    "F": 65,
    "G": 67,
    "A": 69,
    "B": 71,
  }

  print(f"Generating flute MIDI files in {audio_dir} ...")
  for name, midi_note in notes.items():
    out_file = audio_dir / f"flute-{name}.mid"
    make_single_note_midi(name, midi_note, out_file)
    print(f"  - Wrote {out_file.name}")

  print("Done. You can now convert these .mid files to .mp3/.wav if desired for browser playback.")


if __name__ == "__main__":
  main()

