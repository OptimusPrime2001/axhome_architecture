package benchmark

import "testing"

func Sum(numbers []int) int {
	total := 0

	for _, number := range numbers {
		total += number
	}

	return total
}

func BenchmarkSum(b *testing.B) {
	numbers := make([]int, 1000)

	for i := range numbers {
		numbers[i] = i
	}
	b.ReportAllocs()
	b.ResetTimer()
	for b.Loop() {
		Sum(numbers)
	}
}
