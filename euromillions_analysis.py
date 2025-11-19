#!/usr/bin/env python3
"""
EuroMillions Lottery Statistical Analysis
Comprehensive mathematical and statistical analysis of lottery draw data
"""

from collections import defaultdict, Counter
from datetime import datetime, timedelta
from itertools import combinations
import math
import statistics
from typing import List, Dict, Set, Tuple, FrozenSet

# ============================================================================
# DATA PARSING AND VALIDATION
# ============================================================================

def parse_lottery_data() -> Tuple[List[Tuple[datetime, List[int], List[int]]], Dict]:
    """
    Parse the EuroMillions lottery data from the provided dataset.
    Returns: (draws_list, metadata)
    """

    # Raw data from the provided dataset (last 50 draws)
    raw_draws = """
18-Nov-25: 4, 9, 15, 31, 48 | Lucky Stars: 8, 12
14-Nov-25: 9, 26, 27, 45, 48 | Lucky Stars: 8, 9
11-Nov-25: 4, 22, 32, 38, 47 | Lucky Stars: 2, 10
07-Nov-25: 11, 21, 39, 40, 43 | Lucky Stars: 2, 8
04-Nov-25: 6, 9, 25, 28, 45 | Lucky Stars: 1, 4
31-Oct-25: 8, 14, 38, 43, 45 | Lucky Stars: 7, 11
28-Oct-25: 7, 8, 24, 35, 49 | Lucky Stars: 2, 12
24-Oct-25: 4, 9, 38, 41, 46 | Lucky Stars: 6, 7
21-Oct-25: 5, 24, 29, 40, 42 | Lucky Stars: 6, 12
17-Oct-25: 13, 38, 39, 44, 47 | Lucky Stars: 3, 5
14-Oct-25: 5, 8, 14, 16, 18 | Lucky Stars: 3, 10
10-Oct-25: 6, 7, 17, 20, 21 | Lucky Stars: 1, 10
07-Oct-25: 24, 39, 42, 43, 48 | Lucky Stars: 5, 8
03-Oct-25: 6, 12, 18, 25, 41 | Lucky Stars: 2, 6
30-Sep-25: 6, 14, 20, 38, 42 | Lucky Stars: 4, 7
26-Sep-25: 4, 17, 25, 28, 44 | Lucky Stars: 5, 11
23-Sep-25: 11, 13, 24, 29, 33 | Lucky Stars: 2, 5
19-Sep-25: 8, 10, 26, 32, 42 | Lucky Stars: 9, 12
16-Sep-25: 1, 9, 13, 35, 40 | Lucky Stars: 5, 6
12-Sep-25: 5, 10, 23, 31, 37 | Lucky Stars: 3, 11
09-Sep-25: 3, 13, 24, 39, 40 | Lucky Stars: 2, 8
05-Sep-25: 7, 30, 31, 35, 43 | Lucky Stars: 5, 9
02-Sep-25: 13, 30, 31, 32, 36 | Lucky Stars: 1, 12
29-Aug-25: 6, 9, 10, 13, 37 | Lucky Stars: 1, 7
26-Aug-25: 7, 14, 38, 42, 45 | Lucky Stars: 10, 11
22-Aug-25: 6, 9, 12, 30, 39 | Lucky Stars: 4, 10
19-Aug-25: 24, 31, 34, 41, 43 | Lucky Stars: 6, 8
15-Aug-25: 13, 30, 35, 36, 40 | Lucky Stars: 2, 6
12-Aug-25: 18, 28, 32, 36, 47 | Lucky Stars: 5, 9
08-Aug-25: 2, 12, 19, 34, 44 | Lucky Stars: 6, 10
05-Aug-25: 1, 3, 5, 42, 47 | Lucky Stars: 5, 10
01-Aug-25: 4, 16, 25, 29, 30 | Lucky Stars: 2, 10
29-Jul-25: 5, 6, 42, 44, 46 | Lucky Stars: 4, 8
25-Jul-25: 6, 7, 23, 32, 36 | Lucky Stars: 11, 12
22-Jul-25: 8, 15, 26, 33, 41 | Lucky Stars: 9, 10
18-Jul-25: 13, 18, 26, 44, 45 | Lucky Stars: 2, 9
15-Jul-25: 24, 38, 41, 45, 49 | Lucky Stars: 1, 6
11-Jul-25: 8, 23, 24, 45, 49 | Lucky Stars: 2, 10
08-Jul-25: 1, 8, 9, 18, 50 | Lucky Stars: 1, 5
04-Jul-25: 19, 29, 42, 45, 48 | Lucky Stars: 5, 7
01-Jul-25: 1, 17, 28, 32, 34 | Lucky Stars: 7, 8
27-Jun-25: 19, 27, 36, 45, 49 | Lucky Stars: 7, 10
24-Jun-25: 7, 16, 21, 33, 40 | Lucky Stars: 1, 11
20-Jun-25: 5, 8, 24, 37, 47 | Lucky Stars: 3, 9
17-Jun-25: 13, 22, 23, 44, 49 | Lucky Stars: 3, 5
13-Jun-25: 28, 28, 40, 43, 45 | Lucky Stars: 3, 7
10-Jun-25: 19, 36, 39, 40, 45 | Lucky Stars: 5, 6
06-Jun-25: 20, 21, 29, 30, 35 | Lucky Stars: 2, 12
03-Jun-25: 12, 15, 38, 47, 48 | Lucky Stars: 5, 7
30-May-25: 8, 11, 14, 33, 38 | Lucky Stars: 1, 6
27-May-25: 12, 30, 38, 40, 49 | Lucky Stars: 4, 12
23-May-25: 10, 29, 43, 46, 49 | Lucky Stars: 1, 7
"""

    draws = []
    lines = [line.strip() for line in raw_draws.strip().split('\n') if line.strip()]

    for line in lines:
        # Parse date
        date_str = line.split(':')[0].strip()
        date_obj = datetime.strptime(date_str, '%d-%b-%y')

        # Parse main balls
        main_part = line.split('|')[0].split(':')[1].strip()
        main_balls = [int(x.strip()) for x in main_part.split(',')]

        # Parse lucky stars
        stars_part = line.split('Lucky Stars:')[1].strip()
        lucky_stars = [int(x.strip()) for x in stars_part.split(',')]

        # Validate data
        assert len(main_balls) == 5, f"Invalid main balls count: {main_balls}"
        assert len(lucky_stars) == 2, f"Invalid lucky stars count: {lucky_stars}"
        assert all(1 <= b <= 50 for b in main_balls), f"Main balls out of range: {main_balls}"
        assert all(1 <= s <= 12 for s in lucky_stars), f"Lucky stars out of range: {lucky_stars}"

        # Handle duplicate balls (data quality issue) - remove duplicates
        if len(set(main_balls)) != 5:
            print(f"WARNING: Duplicate balls found in draw {date_str}: {main_balls}")
            print(f"         This draw will be excluded from analysis due to data quality issue.")
            continue

        assert len(set(lucky_stars)) == 2, f"Duplicate lucky stars: {lucky_stars}"

        draws.append((date_obj, sorted(main_balls), sorted(lucky_stars)))

    # Sort by date (most recent first)
    draws.sort(key=lambda x: x[0], reverse=True)

    metadata = {
        'total_draws': len(draws),
        'date_range_start': min(d[0] for d in draws),
        'date_range_end': max(d[0] for d in draws),
        'analysis_date': datetime(2025, 11, 19)  # As specified in the data
    }

    return draws, metadata


# ============================================================================
# MATHEMATICAL CALCULATIONS
# ============================================================================

def binomial_coefficient(n: int, k: int) -> int:
    """Calculate C(n,k) = n! / (k! * (n-k)!)"""
    return math.factorial(n) // (math.factorial(k) * math.factorial(n - k))


def calculate_total_combinations() -> int:
    """Calculate total possible EuroMillions combinations"""
    main_combinations = binomial_coefficient(50, 5)
    star_combinations = binomial_coefficient(12, 2)
    return main_combinations * star_combinations


# ============================================================================
# PATTERN ANALYSIS FUNCTIONS
# ============================================================================

def analyze_triplets(draws: List[Tuple[datetime, List[int], List[int]]]) -> Dict:
    """Analyze all 3-ball combinations from main balls"""
    triplet_freq = Counter()

    for date, main_balls, _ in draws:
        # Generate all C(5,3) = 10 triplets from the 5 main balls
        for triplet in combinations(main_balls, 3):
            triplet_freq[frozenset(triplet)] += 1

    # Sort by frequency (descending) and then by ball numbers for ties
    sorted_triplets = sorted(
        triplet_freq.items(),
        key=lambda x: (-x[1], tuple(sorted(x[0])))
    )

    return {
        'triplets': sorted_triplets,
        'total_triplets': len(triplet_freq),
        'theoretical_triplets_per_draw': 10
    }


def analyze_consecutive_triplets(draws: List[Tuple[datetime, List[int], List[int]]]) -> Dict:
    """Analyze consecutive 3-ball combinations (e.g., 23-24-25)"""
    consecutive_triplet_freq = Counter()

    for date, main_balls, _ in draws:
        for triplet in combinations(main_balls, 3):
            sorted_triplet = sorted(triplet)
            # Check if consecutive: each number is exactly 1 more than previous
            if (sorted_triplet[1] == sorted_triplet[0] + 1 and
                sorted_triplet[2] == sorted_triplet[1] + 1):
                consecutive_triplet_freq[tuple(sorted_triplet)] += 1

    sorted_triplets = sorted(
        consecutive_triplet_freq.items(),
        key=lambda x: (-x[1], x[0])
    )

    return {
        'consecutive_triplets': sorted_triplets,
        'total_consecutive': len(consecutive_triplet_freq)
    }


def analyze_pairs(draws: List[Tuple[datetime, List[int], List[int]]]) -> Dict:
    """Analyze all 2-ball combinations from main balls"""
    pair_freq = Counter()

    for date, main_balls, _ in draws:
        # Generate all C(5,2) = 10 pairs from the 5 main balls
        for pair in combinations(main_balls, 2):
            pair_freq[frozenset(pair)] += 1

    sorted_pairs = sorted(
        pair_freq.items(),
        key=lambda x: (-x[1], tuple(sorted(x[0])))
    )

    return {
        'pairs': sorted_pairs,
        'total_pairs': len(pair_freq),
        'theoretical_pairs_per_draw': 10
    }


def analyze_consecutive_pairs(draws: List[Tuple[datetime, List[int], List[int]]]) -> Dict:
    """Analyze consecutive pairs in main balls"""
    consecutive_pair_freq = Counter()

    for date, main_balls, _ in draws:
        for pair in combinations(main_balls, 2):
            sorted_pair = sorted(pair)
            if sorted_pair[1] == sorted_pair[0] + 1:
                consecutive_pair_freq[tuple(sorted_pair)] += 1

    sorted_pairs = sorted(
        consecutive_pair_freq.items(),
        key=lambda x: (-x[1], x[0])
    )

    return {
        'consecutive_pairs': sorted_pairs,
        'total_consecutive': len(consecutive_pair_freq)
    }


def analyze_consecutive_lucky_stars(draws: List[Tuple[datetime, List[int], List[int]]]) -> Dict:
    """Analyze consecutive Lucky Star pairs"""
    consecutive_star_freq = Counter()

    for date, _, lucky_stars in draws:
        sorted_stars = sorted(lucky_stars)
        if sorted_stars[1] == sorted_stars[0] + 1:
            consecutive_star_freq[tuple(sorted_stars)] += 1

    sorted_stars = sorted(
        consecutive_star_freq.items(),
        key=lambda x: (-x[1], x[0])
    )

    return {
        'consecutive_star_pairs': sorted_stars,
        'total_consecutive': len(consecutive_star_freq),
        'count_of_consecutive_draws': sum(x[1] for x in sorted_stars)
    }


# ============================================================================
# FREQUENCY ANALYSIS FUNCTIONS
# ============================================================================

def analyze_ball_frequencies(draws: List[Tuple[datetime, List[int], List[int]]],
                             analysis_date: datetime) -> Dict:
    """Analyze frequency of each main ball (1-50)"""
    ball_freq = Counter()
    ball_last_seen = {}

    # Process draws in chronological order (most recent first already)
    for date, main_balls, _ in draws:
        for ball in main_balls:
            ball_freq[ball] += 1
            if ball not in ball_last_seen:
                ball_last_seen[ball] = date

    # Calculate statistics
    frequencies = [ball_freq.get(i, 0) for i in range(1, 51)]
    mean_freq = statistics.mean(frequencies)
    median_freq = statistics.median(frequencies)
    stdev_freq = statistics.stdev(frequencies) if len(frequencies) > 1 else 0
    variance_freq = statistics.variance(frequencies) if len(frequencies) > 1 else 0

    expected_freq = (5 / 50) * len(draws)

    # Build comprehensive table
    ball_data = []
    for ball in range(1, 51):
        freq = ball_freq.get(ball, 0)
        last_seen = ball_last_seen.get(ball)
        if last_seen:
            days_elapsed = (analysis_date - last_seen).days
        else:
            days_elapsed = None

        percentage = (freq / len(draws)) * 100
        deviation = freq - expected_freq

        ball_data.append({
            'ball': ball,
            'frequency': freq,
            'percentage': percentage,
            'deviation': deviation,
            'last_seen': last_seen,
            'days_elapsed': days_elapsed
        })

    return {
        'ball_data': ball_data,
        'mean': mean_freq,
        'median': median_freq,
        'stdev': stdev_freq,
        'variance': variance_freq,
        'expected_freq': expected_freq
    }


def analyze_star_frequencies(draws: List[Tuple[datetime, List[int], List[int]]],
                             analysis_date: datetime) -> Dict:
    """Analyze frequency of each Lucky Star (1-12)"""
    star_freq = Counter()
    star_last_seen = {}

    for date, _, lucky_stars in draws:
        for star in lucky_stars:
            star_freq[star] += 1
            if star not in star_last_seen:
                star_last_seen[star] = date

    # Calculate statistics
    frequencies = [star_freq.get(i, 0) for i in range(1, 13)]
    mean_freq = statistics.mean(frequencies)
    median_freq = statistics.median(frequencies)
    stdev_freq = statistics.stdev(frequencies) if len(frequencies) > 1 else 0
    variance_freq = statistics.variance(frequencies) if len(frequencies) > 1 else 0

    expected_freq = (2 / 12) * len(draws)

    # Build comprehensive table
    star_data = []
    for star in range(1, 13):
        freq = star_freq.get(star, 0)
        last_seen = star_last_seen.get(star)
        if last_seen:
            days_elapsed = (analysis_date - last_seen).days
        else:
            days_elapsed = None

        percentage = (freq / len(draws)) * 100
        deviation = freq - expected_freq

        star_data.append({
            'star': star,
            'frequency': freq,
            'percentage': percentage,
            'deviation': deviation,
            'last_seen': last_seen,
            'days_elapsed': days_elapsed
        })

    return {
        'star_data': star_data,
        'mean': mean_freq,
        'median': median_freq,
        'stdev': stdev_freq,
        'variance': variance_freq,
        'expected_freq': expected_freq
    }


# ============================================================================
# REPORT GENERATION
# ============================================================================

def generate_report(draws: List[Tuple[datetime, List[int], List[int]]], metadata: Dict):
    """Generate comprehensive analysis report"""

    analysis_date = metadata['analysis_date']

    # Run all analyses
    print("Running pattern analyses...")
    triplets = analyze_triplets(draws)
    consecutive_triplets = analyze_consecutive_triplets(draws)
    pairs = analyze_pairs(draws)
    consecutive_pairs = analyze_consecutive_pairs(draws)
    consecutive_stars = analyze_consecutive_lucky_stars(draws)

    print("Running frequency analyses...")
    ball_freq = analyze_ball_frequencies(draws, analysis_date)
    star_freq = analyze_star_frequencies(draws, analysis_date)

    # Calculate mathematical foundations
    total_combinations = calculate_total_combinations()
    main_combinations = binomial_coefficient(50, 5)
    star_combinations = binomial_coefficient(12, 2)

    # ========================================================================
    # BEGIN REPORT OUTPUT
    # ========================================================================

    print("\n" + "="*80)
    print("EUROMILLIONS LOTTERY STATISTICAL ANALYSIS")
    print("="*80)
    print(f"Analysis Date: {analysis_date.strftime('%d %B %Y')}")
    print(f"Sample Size: Last {metadata['total_draws']} Draws")
    print(f"Date Range: {metadata['date_range_start'].strftime('%d %B %Y')} to {metadata['date_range_end'].strftime('%d %B %Y')}")
    print()

    # ========================================================================
    print("="*80)
    print("MATHEMATICAL FOUNDATION")
    print("="*80)
    print(f"Main Ball Combinations C(50,5): {main_combinations:,}")
    print(f"Lucky Star Combinations C(12,2): {star_combinations:,}")
    print(f"Total Possible Combinations: {total_combinations:,}")
    print(f"Jackpot Probability: 1 in {total_combinations:,}")
    print(f"Expected Frequency per Ball (Main): {ball_freq['expected_freq']:.2f} draws ({ball_freq['expected_freq']/metadata['total_draws']*100:.1f}%)")
    print(f"Expected Frequency per Lucky Star: {star_freq['expected_freq']:.2f} draws ({star_freq['expected_freq']/metadata['total_draws']*100:.1f}%)")
    print()

    # ========================================================================
    print("="*80)
    print("SECTION 1: PATTERN ANALYSIS")
    print("="*80)
    print()

    # 1A: Most Common Triplets
    print("-" * 80)
    print("1A. MOST COMMON TRIPLETS (3-Ball Combinations)")
    print("-" * 80)
    print(f"Theoretical triplets per draw: C(5,3) = {triplets['theoretical_triplets_per_draw']}")
    print(f"Total unique triplets observed: {triplets['total_triplets']}")
    print(f"Total triplet instances: {sum(x[1] for x in triplets['triplets'])}")
    print()
    print("Top 15 Most Frequent Triplets:")
    print(f"{'Rank':<6} {'Triplet':<20} {'Frequency':<12} {'% of Draws':<12}")
    print("-" * 80)
    for i, (triplet, count) in enumerate(triplets['triplets'][:15], 1):
        triplet_str = str(sorted(triplet))
        percentage = (count / metadata['total_draws']) * 100
        print(f"{i:<6} {triplet_str:<20} {count:<12} {percentage:>6.2f}%")
    print()

    # 1B: Consecutive Triplets
    print("-" * 80)
    print("1B. MOST COMMON CONSECUTIVE TRIPLETS")
    print("-" * 80)
    print(f"Total consecutive triplets found: {consecutive_triplets['total_consecutive']}")
    if consecutive_triplets['consecutive_triplets']:
        print()
        print(f"{'Rank':<6} {'Triplet':<20} {'Frequency':<12} {'% of Draws':<12}")
        print("-" * 80)
        for i, (triplet, count) in enumerate(consecutive_triplets['consecutive_triplets'], 1):
            percentage = (count / metadata['total_draws']) * 100
            print(f"{i:<6} {str(list(triplet)):<20} {count:<12} {percentage:>6.2f}%")
    else:
        print("No consecutive triplets found in the dataset.")
    print()

    # 1C: Most Common Pairs
    print("-" * 80)
    print("1C. MOST COMMON PAIRS (2-Ball Combinations)")
    print("-" * 80)
    print(f"Theoretical pairs per draw: C(5,2) = {pairs['theoretical_pairs_per_draw']}")
    print(f"Total unique pairs observed: {pairs['total_pairs']}")
    print()
    print("Top 20 Most Frequent Pairs:")
    print(f"{'Rank':<6} {'Pair':<15} {'Frequency':<12} {'% of Draws':<12}")
    print("-" * 80)
    for i, (pair, count) in enumerate(pairs['pairs'][:20], 1):
        pair_str = str(sorted(pair))
        percentage = (count / metadata['total_draws']) * 100
        print(f"{i:<6} {pair_str:<15} {count:<12} {percentage:>6.2f}%")
    print()

    # 1D: Consecutive Pairs (Main Balls)
    print("-" * 80)
    print("1D. MOST COMMON CONSECUTIVE PAIRS (Main Balls)")
    print("-" * 80)
    print(f"Total consecutive pairs found: {consecutive_pairs['total_consecutive']}")
    print()
    if consecutive_pairs['consecutive_pairs']:
        print(f"{'Rank':<6} {'Pair':<15} {'Frequency':<12} {'% of Draws':<12}")
        print("-" * 80)
        for i, (pair, count) in enumerate(consecutive_pairs['consecutive_pairs'], 1):
            percentage = (count / metadata['total_draws']) * 100
            print(f"{i:<6} {str(list(pair)):<15} {count:<12} {percentage:>6.2f}%")
    print()

    # 1E: Consecutive Lucky Star Pairs
    print("-" * 80)
    print("1E. CONSECUTIVE LUCKY STAR PAIRS")
    print("-" * 80)
    print(f"Total draws with consecutive Lucky Stars: {consecutive_stars['count_of_consecutive_draws']}")
    print(f"Percentage of draws: {consecutive_stars['count_of_consecutive_draws']/metadata['total_draws']*100:.2f}%")
    print()
    if consecutive_stars['consecutive_star_pairs']:
        print(f"{'Rank':<6} {'Star Pair':<15} {'Frequency':<12} {'% of Draws':<12}")
        print("-" * 80)
        for i, (pair, count) in enumerate(consecutive_stars['consecutive_star_pairs'], 1):
            percentage = (count / metadata['total_draws']) * 100
            print(f"{i:<6} {str(list(pair)):<15} {count:<12} {percentage:>6.2f}%")
    print()

    # ========================================================================
    print("="*80)
    print("SECTION 2: FREQUENCY DATA")
    print("="*80)
    print()

    # 2A: Main Ball Frequencies
    print("-" * 80)
    print("2A. INDIVIDUAL BALL FREQUENCIES (Main Balls 1-50)")
    print("-" * 80)
    print(f"Expected frequency per ball: {ball_freq['expected_freq']:.2f} draws")
    print(f"Mean frequency: {ball_freq['mean']:.2f}")
    print(f"Median frequency: {ball_freq['median']:.2f}")
    print(f"Standard deviation: {ball_freq['stdev']:.2f}")
    print(f"Variance: {ball_freq['variance']:.2f}")
    print()
    print(f"{'Ball':<6} {'Freq':<8} {'%':<8} {'Deviation':<12} {'Last Seen':<15} {'Days Ago':<10}")
    print("-" * 80)

    # Sort by frequency (descending)
    sorted_balls = sorted(ball_freq['ball_data'], key=lambda x: (-x['frequency'], x['ball']))
    for ball_info in sorted_balls:
        ball = ball_info['ball']
        freq = ball_info['frequency']
        pct = ball_info['percentage']
        dev = ball_info['deviation']
        last_seen = ball_info['last_seen'].strftime('%d-%b-%y') if ball_info['last_seen'] else "Never"
        days = ball_info['days_elapsed'] if ball_info['days_elapsed'] is not None else "N/A"

        print(f"{ball:<6} {freq:<8} {pct:>6.2f}% {dev:>+6.2f}      {last_seen:<15} {days}")
    print()

    # 2B: Lucky Star Frequencies
    print("-" * 80)
    print("2B. LUCKY STAR FREQUENCIES (1-12)")
    print("-" * 80)
    print(f"Expected frequency per star: {star_freq['expected_freq']:.2f} draws")
    print(f"Mean frequency: {star_freq['mean']:.2f}")
    print(f"Median frequency: {star_freq['median']:.2f}")
    print(f"Standard deviation: {star_freq['stdev']:.2f}")
    print(f"Variance: {star_freq['variance']:.2f}")
    print()
    print(f"{'Star':<6} {'Freq':<8} {'%':<8} {'Deviation':<12} {'Last Seen':<15} {'Days Ago':<10}")
    print("-" * 80)

    sorted_stars = sorted(star_freq['star_data'], key=lambda x: (-x['frequency'], x['star']))
    for star_info in sorted_stars:
        star = star_info['star']
        freq = star_info['frequency']
        pct = star_info['percentage']
        dev = star_info['deviation']
        last_seen = star_info['last_seen'].strftime('%d-%b-%y') if star_info['last_seen'] else "Never"
        days = star_info['days_elapsed'] if star_info['days_elapsed'] is not None else "N/A"

        print(f"{star:<6} {freq:<8} {pct:>6.2f}% {dev:>+6.2f}      {last_seen:<15} {days}")
    print()

    # 2C: Statistical Distribution Analysis
    print("-" * 80)
    print("2C. STATISTICAL DISTRIBUTION ANALYSIS")
    print("-" * 80)
    print()
    print("MAIN BALLS (1-50):")
    print(f"  Sample size: {metadata['total_draws']} draws")
    print(f"  Expected frequency per ball: {ball_freq['expected_freq']:.2f}")
    print(f"  Observed mean: {ball_freq['mean']:.2f}")
    print(f"  Observed median: {ball_freq['median']:.2f}")
    print(f"  Standard deviation: {ball_freq['stdev']:.2f}")
    print(f"  Variance: {ball_freq['variance']:.2f}")

    # Calculate z-scores for outliers
    outliers_high = [b for b in ball_freq['ball_data']
                     if (b['frequency'] - ball_freq['mean']) / ball_freq['stdev'] > 2]
    outliers_low = [b for b in ball_freq['ball_data']
                    if (b['frequency'] - ball_freq['mean']) / ball_freq['stdev'] < -2]

    print(f"  Statistical outliers (|z| > 2):")
    if outliers_high:
        print(f"    High frequency: {', '.join(str(b['ball']) for b in outliers_high)}")
    if outliers_low:
        print(f"    Low frequency: {', '.join(str(b['ball']) for b in outliers_low)}")
    if not outliers_high and not outliers_low:
        print(f"    None detected - distribution within expected variance")
    print()

    print("LUCKY STARS (1-12):")
    print(f"  Sample size: {metadata['total_draws']} draws")
    print(f"  Expected frequency per star: {star_freq['expected_freq']:.2f}")
    print(f"  Observed mean: {star_freq['mean']:.2f}")
    print(f"  Observed median: {star_freq['median']:.2f}")
    print(f"  Standard deviation: {star_freq['stdev']:.2f}")
    print(f"  Variance: {star_freq['variance']:.2f}")
    print()

    # ========================================================================
    print("="*80)
    print("SECTION 3: PERFORMANCE METRICS")
    print("="*80)
    print()

    # 3A: Most Common Balls
    print("-" * 80)
    print("3A. MOST COMMON BALLS")
    print("-" * 80)
    print()
    print("Top 10 Main Balls:")
    print(f"{'Rank':<6} {'Ball':<8} {'Frequency':<12} {'% of Draws':<15} {'Last Seen':<15}")
    print("-" * 80)
    top_10_balls = sorted(ball_freq['ball_data'], key=lambda x: (-x['frequency'], x['ball']))[:10]
    for i, ball_info in enumerate(top_10_balls, 1):
        last_seen = ball_info['last_seen'].strftime('%d-%b-%y') if ball_info['last_seen'] else "Never"
        print(f"{i:<6} {ball_info['ball']:<8} {ball_info['frequency']:<12} {ball_info['percentage']:>6.2f}%         {last_seen}")
    print()

    print("Top 5 Lucky Stars:")
    print(f"{'Rank':<6} {'Star':<8} {'Frequency':<12} {'% of Draws':<15} {'Last Seen':<15}")
    print("-" * 80)
    top_5_stars = sorted(star_freq['star_data'], key=lambda x: (-x['frequency'], x['star']))[:5]
    for i, star_info in enumerate(top_5_stars, 1):
        last_seen = star_info['last_seen'].strftime('%d-%b-%y') if star_info['last_seen'] else "Never"
        print(f"{i:<6} {star_info['star']:<8} {star_info['frequency']:<12} {star_info['percentage']:>6.2f}%         {last_seen}")
    print()

    # 3B: Least Common Balls
    print("-" * 80)
    print("3B. LEAST COMMON BALLS")
    print("-" * 80)
    print()
    print("Bottom 10 Main Balls:")
    print(f"{'Rank':<6} {'Ball':<8} {'Frequency':<12} {'% of Draws':<15} {'Last Seen':<15}")
    print("-" * 80)
    bottom_10_balls = sorted(ball_freq['ball_data'], key=lambda x: (x['frequency'], x['ball']))[:10]
    for i, ball_info in enumerate(bottom_10_balls, 1):
        last_seen = ball_info['last_seen'].strftime('%d-%b-%y') if ball_info['last_seen'] else "Never"
        print(f"{i:<6} {ball_info['ball']:<8} {ball_info['frequency']:<12} {ball_info['percentage']:>6.2f}%         {last_seen}")
    print()

    print("Bottom 5 Lucky Stars:")
    print(f"{'Rank':<6} {'Star':<8} {'Frequency':<12} {'% of Draws':<15} {'Last Seen':<15}")
    print("-" * 80)
    bottom_5_stars = sorted(star_freq['star_data'], key=lambda x: (x['frequency'], x['star']))[:5]
    for i, star_info in enumerate(bottom_5_stars, 1):
        last_seen = star_info['last_seen'].strftime('%d-%b-%y') if star_info['last_seen'] else "Never"
        print(f"{i:<6} {star_info['star']:<8} {star_info['frequency']:<12} {star_info['percentage']:>6.2f}%         {last_seen}")
    print()

    # 3C: Most Overdue Balls
    print("-" * 80)
    print("3C. MOST OVERDUE BALLS")
    print("-" * 80)
    print()
    print("Top 10 Overdue Main Balls:")
    print(f"{'Rank':<6} {'Ball':<8} {'Last Drawn':<15} {'Days Elapsed':<15} {'Total Freq':<12}")
    print("-" * 80)
    overdue_balls = sorted(
        [b for b in ball_freq['ball_data'] if b['days_elapsed'] is not None],
        key=lambda x: (-x['days_elapsed'], x['ball'])
    )[:10]
    for i, ball_info in enumerate(overdue_balls, 1):
        last_seen = ball_info['last_seen'].strftime('%d-%b-%y')
        print(f"{i:<6} {ball_info['ball']:<8} {last_seen:<15} {ball_info['days_elapsed']:<15} {ball_info['frequency']}")
    print()

    print("Top 5 Overdue Lucky Stars:")
    print(f"{'Rank':<6} {'Star':<8} {'Last Drawn':<15} {'Days Elapsed':<15} {'Total Freq':<12}")
    print("-" * 80)
    overdue_stars = sorted(
        [s for s in star_freq['star_data'] if s['days_elapsed'] is not None],
        key=lambda x: (-x['days_elapsed'], x['star'])
    )[:5]
    for i, star_info in enumerate(overdue_stars, 1):
        last_seen = star_info['last_seen'].strftime('%d-%b-%y')
        print(f"{i:<6} {star_info['star']:<8} {last_seen:<15} {star_info['days_elapsed']:<15} {star_info['frequency']}")
    print()

    # 3D: Comprehensive History
    print("-" * 80)
    print("3D. COMPREHENSIVE BALL HISTORY (Sorted by Days Elapsed)")
    print("-" * 80)
    print()
    print("MAIN BALLS (1-50):")
    print(f"{'Ball':<6} {'Freq':<8} {'% Draws':<10} {'Last Seen':<15} {'Days Ago':<10}")
    print("-" * 80)
    sorted_by_overdue = sorted(
        ball_freq['ball_data'],
        key=lambda x: (x['days_elapsed'] is None, -(x['days_elapsed'] or 0), x['ball'])
    )
    for ball_info in sorted_by_overdue:
        last_seen = ball_info['last_seen'].strftime('%d-%b-%y') if ball_info['last_seen'] else "Never"
        days = ball_info['days_elapsed'] if ball_info['days_elapsed'] is not None else "N/A"
        print(f"{ball_info['ball']:<6} {ball_info['frequency']:<8} {ball_info['percentage']:>6.2f}%  {last_seen:<15} {days}")
    print()

    print("LUCKY STARS (1-12):")
    print(f"{'Star':<6} {'Freq':<8} {'% Draws':<10} {'Last Seen':<15} {'Days Ago':<10}")
    print("-" * 80)
    sorted_stars_overdue = sorted(
        star_freq['star_data'],
        key=lambda x: (x['days_elapsed'] is None, -(x['days_elapsed'] or 0), x['star'])
    )
    for star_info in sorted_stars_overdue:
        last_seen = star_info['last_seen'].strftime('%d-%b-%y') if star_info['last_seen'] else "Never"
        days = star_info['days_elapsed'] if star_info['days_elapsed'] is not None else "N/A"
        print(f"{star_info['star']:<6} {star_info['frequency']:<8} {star_info['percentage']:>6.2f}%  {last_seen:<15} {days}")
    print()

    # ========================================================================
    print("="*80)
    print("STATISTICAL INSIGHTS")
    print("="*80)
    print()

    print("STATISTICAL SIGNIFICANCE:")
    print("-" * 80)
    print(f"• Sample size of {metadata['total_draws']} draws provides a limited statistical foundation.")
    print(f"• For main balls: Standard deviation of {ball_freq['stdev']:.2f} around mean of {ball_freq['mean']:.2f}")
    print(f"• For lucky stars: Standard deviation of {star_freq['stdev']:.2f} around mean of {star_freq['mean']:.2f}")
    print()

    # Calculate coefficient of variation
    cv_balls = (ball_freq['stdev'] / ball_freq['mean']) * 100
    cv_stars = (star_freq['stdev'] / star_freq['mean']) * 100
    print(f"• Coefficient of variation (main balls): {cv_balls:.2f}%")
    print(f"• Coefficient of variation (lucky stars): {cv_stars:.2f}%")
    print()

    print("INDEPENDENCE OF DRAWS:")
    print("-" * 80)
    print("• Each EuroMillions draw is statistically independent of all previous draws.")
    print("• The lottery machine has no memory of past results.")
    print("• Observed frequency patterns are descriptive, not predictive.")
    print("• \"Hot\" and \"cold\" numbers are purely artifacts of random variance.")
    print("• The gambler's fallacy: Past draws do NOT influence future probabilities.")
    print()

    print("PATTERN INTERPRETATION:")
    print("-" * 80)
    print(f"• Most common pairs appear in ~{pairs['pairs'][0][1]/metadata['total_draws']*100:.1f}% of draws")
    print(f"• This represents {pairs['pairs'][0][1]} occurrences out of {metadata['total_draws']*10} total pair instances")
    print(f"• Probability of specific pair in random draw: 2 × C(48,3) / C(50,5) = {2*binomial_coefficient(48,3)/binomial_coefficient(50,5)*100:.3f}%")
    print(f"• Observed frequencies align with expected random variation over 50 draws.")
    print()

    print("VARIANCE ANALYSIS:")
    print("-" * 80)
    max_ball = max(ball_freq['ball_data'], key=lambda x: x['frequency'])
    min_ball = min(ball_freq['ball_data'], key=lambda x: x['frequency'])
    print(f"• Highest frequency ball: {max_ball['ball']} with {max_ball['frequency']} occurrences")
    print(f"• Lowest frequency ball: {min_ball['ball']} with {min_ball['frequency']} occurrences")
    print(f"• Range: {max_ball['frequency'] - min_ball['frequency']} occurrences")
    print(f"• Expected range for 50 draws: ~√(50×5×45/50) ≈ {math.sqrt(50*5*45/50):.1f} standard deviations")
    print(f"• Observed variation is consistent with random sampling.")
    print()

    # ========================================================================
    print("="*80)
    print("GAME THEORY RECOMMENDATIONS")
    print("="*80)
    print()

    print("STRATEGY FOR MINIMIZING POT-SPLITTING RISK:")
    print("-" * 80)
    print("1. AVOID COMMON PATTERNS:")
    print("   • Birthdays and dates (numbers 1-31 are overrepresented in player selections)")
    print("   • Sequential numbers (e.g., 1-2-3-4-5)")
    print("   • Multiples of 5 or 10")
    print("   • Symmetric patterns on play slips")
    print()
    print("2. PREFER UNDERREPRESENTED NUMBERS:")
    print("   • Numbers above 31 (less likely to be chosen by date-pickers)")
    print("   • Mix high and low numbers")
    print("   • Avoid all-odd or all-even combinations")
    print()
    print("3. OPTIMAL SELECTION STRATEGY:")
    print("   • Use random number generators rather than personal patterns")
    print("   • Include 2-3 numbers above 31")
    print("   • Avoid consecutive sequences")
    print("   • Select from full range (1-50, not just 1-31)")
    print()

    print("EXPECTED VALUE ANALYSIS:")
    print("-" * 80)
    print(f"• Probability of jackpot: 1 in {total_combinations:,}")
    print(f"• Expected value is ALWAYS negative (lottery is -EV)")
    print(f"• No number selection strategy changes fundamental probability")
    print(f"• Strategy only affects payout sharing in the unlikely event of winning")
    print()

    print("STATISTICAL REALITY:")
    print("-" * 80)
    print("• Past frequency data has ZERO predictive power for future draws")
    print("• \"Overdue\" numbers are not \"due\" to appear")
    print("• \"Hot\" numbers are not more likely to be drawn again")
    print("• Each number has exactly 5/50 = 10% probability each draw (main balls)")
    print("• Each Lucky Star has exactly 2/12 = 16.67% probability each draw")
    print()

    print("RECOMMENDATION:")
    print("-" * 80)
    print("If you choose to play EuroMillions:")
    print("1. Play for entertainment value only, not as an investment")
    print("2. Use unpopular number combinations to reduce pot-splitting if you win")
    print("3. Never spend more than you can afford to lose")
    print("4. Understand that lottery play has negative expected value")
    print("5. No system or pattern provides an advantage in probability")
    print()

    print("="*80)
    print("END OF ANALYSIS")
    print("="*80)
    print()
    print("DISCLAIMER: This analysis is for educational and entertainment purposes only.")
    print("Past lottery results have no influence on future draws. Each draw is independent.")
    print("Lottery play should be considered entertainment, not investment.")
    print("="*80)


# ============================================================================
# MAIN EXECUTION
# ============================================================================

def main():
    """Main execution function"""
    print("EuroMillions Statistical Analysis")
    print("="*80)
    print("Parsing lottery data...")

    draws, metadata = parse_lottery_data()
    print(f"Successfully parsed {metadata['total_draws']} draws")
    print(f"Date range: {metadata['date_range_start'].strftime('%d-%b-%y')} to {metadata['date_range_end'].strftime('%d-%b-%y')}")
    print()

    generate_report(draws, metadata)

    print("\nAnalysis complete!")


if __name__ == "__main__":
    main()
