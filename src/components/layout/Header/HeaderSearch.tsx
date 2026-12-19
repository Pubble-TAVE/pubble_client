import { useId, useState, type KeyboardEvent } from 'react';
import SearchResultItem, { type SearchResult } from '@/components/layout/Header/SearchResultItem';
import { searchResults } from '@/mocks/searchResults';
import { cn } from '@/shared/utils/cn';

interface HeaderSearchProps {
  placeholder: string;
  defaultQuery?: string;
  onSelect?: (item: SearchResult) => void;
  className?: string;
}

export default function HeaderSearch({
  placeholder,
  defaultQuery = '',
  onSelect,
  className,
}: HeaderSearchProps) {
  const listboxId = useId();
  const [query, setQuery] = useState(defaultQuery);
  const [isOpen, setIsOpen] = useState(defaultQuery !== '');
  const [activeIndex, setActiveIndex] = useState(-1);

  const keyword = query.trim().toLowerCase();
  const results = keyword
    ? searchResults.filter(({ title }) => title.toLowerCase().includes(keyword))
    : [];
  const isDropdownVisible = isOpen && keyword !== '';
  const isListVisible = isDropdownVisible && results.length > 0;
  const getOptionId = (id: number) => `${listboxId}-${id}`;

  const open = () => setIsOpen(true);

  const close = () => {
    setIsOpen(false);
    setActiveIndex(-1);
  };

  const handleSelect = (item: SearchResult) => {
    onSelect?.(item);
    close();
  };

  const moveActive = (step: 1 | -1) => {
    open();
    if (results.length === 0) return;
    setActiveIndex((index) => {
      if (index === -1) return step === 1 ? 0 : results.length - 1;
      return (index + step + results.length) % results.length;
    });
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing) return;

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        moveActive(1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        moveActive(-1);
        break;
      case 'Enter':
        if (isListVisible && activeIndex !== -1) {
          event.preventDefault();
          handleSelect(results[activeIndex]);
        }
        break;
      case 'Escape':
        close();
        break;
    }
  };

  return (
    <div className={cn('relative w-81.25', className)}>
      <input
        type="text"
        role="combobox"
        value={query}
        placeholder={placeholder}
        aria-label={placeholder}
        aria-autocomplete="list"
        aria-expanded={isListVisible}
        aria-controls={isListVisible ? listboxId : undefined}
        aria-activedescendant={
          isListVisible && activeIndex !== -1 ? getOptionId(results[activeIndex].id) : undefined
        }
        autoComplete="off"
        onFocus={open}
        onClick={open}
        onBlur={close}
        onKeyDown={handleKeyDown}
        onChange={(event) => {
          setQuery(event.target.value);
          setActiveIndex(-1);
          open();
        }}
        className={cn(
          'text-body3-regular text-gray-5 placeholder:text-gray-5 border-gray-white bg-gray-white focus:border-main-1 block w-full rounded-xl border px-3.75 py-2.75 outline-none focus:placeholder:text-transparent',
          isDropdownVisible && 'border-main-1',
        )}
      />
      {isDropdownVisible && (
        <div
          className="bg-gray-white shadow-card absolute inset-x-0 top-full z-10 mt-1 rounded-2xl p-4"
          onMouseDown={(event) => event.preventDefault()}
        >
          {results.length > 0 ? (
            <div className="flex flex-col gap-1 p-2">
              <p className="text-caption1-medium text-gray-5">검색 결과</p>
              <ul
                id={listboxId}
                role="listbox"
                aria-label="검색 결과"
                className="flex flex-col gap-1"
              >
                {results.map((item, index) => (
                  <SearchResultItem
                    key={item.id}
                    {...item}
                    optionId={getOptionId(item.id)}
                    state={index === activeIndex ? 'hover' : 'default'}
                    onSelect={handleSelect}
                    onMouseMove={() => setActiveIndex(index)}
                    onMouseLeave={() => setActiveIndex(-1)}
                  />
                ))}
              </ul>
            </div>
          ) : (
            <p className="text-body3-regular text-gray-5">일치하는 검색 결과가 없어요.</p>
          )}
        </div>
      )}
    </div>
  );
}
