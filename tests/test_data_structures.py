"""Comprehensive tests for the data_structures module."""

import pytest

from src.data_structures import LinkedList, Queue, Stack


class TestStack:
    def test_new_stack_is_empty(self):
        s = Stack()
        assert s.is_empty() is True

    def test_push_makes_non_empty(self):
        s = Stack()
        s.push(1)
        assert s.is_empty() is False

    def test_push_and_pop(self):
        s = Stack()
        s.push(42)
        assert s.pop() == 42

    def test_lifo_order(self):
        s = Stack()
        s.push(1)
        s.push(2)
        s.push(3)
        assert s.pop() == 3
        assert s.pop() == 2
        assert s.pop() == 1

    def test_peek_returns_top(self):
        s = Stack()
        s.push(10)
        s.push(20)
        assert s.peek() == 20

    def test_peek_does_not_remove(self):
        s = Stack()
        s.push(10)
        s.peek()
        assert s.size() == 1

    def test_size(self):
        s = Stack()
        assert s.size() == 0
        s.push("a")
        assert s.size() == 1
        s.push("b")
        assert s.size() == 2
        s.pop()
        assert s.size() == 1

    def test_pop_empty_raises(self):
        s = Stack()
        with pytest.raises(IndexError, match="empty stack"):
            s.pop()

    def test_peek_empty_raises(self):
        s = Stack()
        with pytest.raises(IndexError, match="empty stack"):
            s.peek()

    def test_push_various_types(self):
        s = Stack()
        s.push(1)
        s.push("hello")
        s.push([1, 2])
        assert s.pop() == [1, 2]
        assert s.pop() == "hello"
        assert s.pop() == 1


class TestQueue:
    def test_new_queue_is_empty(self):
        q = Queue()
        assert q.is_empty() is True

    def test_enqueue_makes_non_empty(self):
        q = Queue()
        q.enqueue(1)
        assert q.is_empty() is False

    def test_enqueue_and_dequeue(self):
        q = Queue()
        q.enqueue(42)
        assert q.dequeue() == 42

    def test_fifo_order(self):
        q = Queue()
        q.enqueue(1)
        q.enqueue(2)
        q.enqueue(3)
        assert q.dequeue() == 1
        assert q.dequeue() == 2
        assert q.dequeue() == 3

    def test_front_returns_first(self):
        q = Queue()
        q.enqueue(10)
        q.enqueue(20)
        assert q.front() == 10

    def test_front_does_not_remove(self):
        q = Queue()
        q.enqueue(10)
        q.front()
        assert q.size() == 1

    def test_size(self):
        q = Queue()
        assert q.size() == 0
        q.enqueue("a")
        assert q.size() == 1
        q.enqueue("b")
        assert q.size() == 2
        q.dequeue()
        assert q.size() == 1

    def test_dequeue_empty_raises(self):
        q = Queue()
        with pytest.raises(IndexError, match="empty queue"):
            q.dequeue()

    def test_front_empty_raises(self):
        q = Queue()
        with pytest.raises(IndexError, match="empty queue"):
            q.front()


class TestLinkedList:
    def test_new_list_is_empty(self):
        ll = LinkedList()
        assert ll.is_empty() is True
        assert ll.size() == 0

    def test_append_single(self):
        ll = LinkedList()
        ll.append(1)
        assert ll.is_empty() is False
        assert ll.size() == 1
        assert ll.to_list() == [1]

    def test_append_multiple(self):
        ll = LinkedList()
        ll.append(1)
        ll.append(2)
        ll.append(3)
        assert ll.to_list() == [1, 2, 3]
        assert ll.size() == 3

    def test_prepend_single(self):
        ll = LinkedList()
        ll.prepend(1)
        assert ll.to_list() == [1]

    def test_prepend_multiple(self):
        ll = LinkedList()
        ll.prepend(1)
        ll.prepend(2)
        ll.prepend(3)
        assert ll.to_list() == [3, 2, 1]

    def test_prepend_and_append(self):
        ll = LinkedList()
        ll.append(2)
        ll.prepend(1)
        ll.append(3)
        assert ll.to_list() == [1, 2, 3]

    def test_delete_head(self):
        ll = LinkedList()
        ll.append(1)
        ll.append(2)
        assert ll.delete(1) is True
        assert ll.to_list() == [2]
        assert ll.size() == 1

    def test_delete_middle(self):
        ll = LinkedList()
        ll.append(1)
        ll.append(2)
        ll.append(3)
        assert ll.delete(2) is True
        assert ll.to_list() == [1, 3]

    def test_delete_tail(self):
        ll = LinkedList()
        ll.append(1)
        ll.append(2)
        ll.append(3)
        assert ll.delete(3) is True
        assert ll.to_list() == [1, 2]

    def test_delete_not_found(self):
        ll = LinkedList()
        ll.append(1)
        assert ll.delete(99) is False
        assert ll.size() == 1

    def test_delete_empty_list(self):
        ll = LinkedList()
        assert ll.delete(1) is False

    def test_find_existing(self):
        ll = LinkedList()
        ll.append(10)
        ll.append(20)
        node = ll.find(20)
        assert node is not None
        assert node.data == 20

    def test_find_not_existing(self):
        ll = LinkedList()
        ll.append(10)
        assert ll.find(99) is None

    def test_find_in_empty_list(self):
        ll = LinkedList()
        assert ll.find(1) is None

    def test_to_list_empty(self):
        ll = LinkedList()
        assert ll.to_list() == []

    def test_size_after_operations(self):
        ll = LinkedList()
        ll.append(1)
        ll.append(2)
        ll.prepend(0)
        assert ll.size() == 3
        ll.delete(1)
        assert ll.size() == 2
