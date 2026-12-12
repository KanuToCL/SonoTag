"""Loudness Relabel smoothing (FLAM paper, Section C.4) at 50 Hz frames, threshold 0.5."""

import pytest
from app.services.flam import postprocess_frame_scores

HI, LO = 0.9, 0.1


def test_empty_input_returns_empty():
    assert postprocess_frame_scores([]) == []


def test_short_gap_between_events_is_filled_to_threshold():
    scores = [HI] * 5 + [LO] * 3 + [HI] * 5
    assert postprocess_frame_scores(scores) == [HI] * 5 + [0.5] * 3 + [HI] * 5


def test_gap_of_min_length_is_not_filled():
    scores = [HI] * 5 + [LO] * 10 + [HI] * 5
    assert postprocess_frame_scores(scores)[5:15] == [LO] * 10


def test_gap_at_the_edge_is_not_filled():
    scores = [LO] * 3 + [HI] * 5
    assert postprocess_frame_scores(scores)[:3] == [LO] * 3


def test_single_frame_spike_is_removed_when_there_is_a_long_event():
    scores = [HI] * 12 + [LO] * 20 + [HI] + [LO] * 5
    out = postprocess_frame_scores(scores)
    assert out[:12] == [HI] * 12
    assert out[32] == pytest.approx(0.25)


def test_isolated_spike_is_kept_when_total_activity_is_short():
    scores = [LO] * 5 + [HI] + [LO] * 5
    assert postprocess_frame_scores(scores)[5] == HI


def test_non_event_frames_are_capped_at_half_the_threshold():
    assert postprocess_frame_scores([0.4]) == [pytest.approx(0.25)]


def test_output_length_matches_input():
    scores = [HI, LO] * 50
    assert len(postprocess_frame_scores(scores)) == len(scores)
